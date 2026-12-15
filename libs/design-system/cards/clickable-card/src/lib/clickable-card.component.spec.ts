import { render, screen } from '@testing-library/angular';
import { ClickableCardComponent } from './clickable-card.component';

describe('ClickableCardComponent', () => {
  const inputs = { label: 'Label', link: 'https://example.com' };

  it('should wrap the card in a link named by its level 3 heading label', async () => {
    await render(ClickableCardComponent, { inputs: { ...inputs, eyebrow: 'Eyebrow', description: 'Description' } });

    const heading = screen.getByRole('heading', { level: 3, name: 'Label' });
    const link = screen.getByRole('link', { name: 'Label' });
    expect(link).toContainElement(heading);
    expect(link).toContainElement(screen.getByText('Eyebrow'));
    expect(link).toHaveAttribute('href', 'https://example.com');
  });

  it('should describe the link with the description', async () => {
    await render(ClickableCardComponent, { inputs: { ...inputs, description: 'Description' } });

    expect(screen.getByRole('link')).toHaveAccessibleDescription('Description');
  });

  it('should set the heading level', async () => {
    await render(ClickableCardComponent, { inputs: { ...inputs, level: 2 } });

    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('should describe external links as opening in a new tab', async () => {
    await render(ClickableCardComponent, { inputs: { ...inputs, external: true } });

    const link = screen.getByRole('link', { name: 'Label' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAccessibleDescription('Opens in a new tab');
  });

  it('should describe external links with the description and new tab hint', async () => {
    await render(ClickableCardComponent, { inputs: { ...inputs, description: 'Description', external: true } });

    expect(screen.getByRole('link')).toHaveAccessibleDescription('Description Opens in a new tab');
  });

  it('should not describe internal links without a description', async () => {
    await render(ClickableCardComponent, { inputs });

    expect(screen.getByRole('link')).not.toHaveAttribute('aria-describedby');
  });

  it('should show the eyebrow and description when set', async () => {
    await render(ClickableCardComponent, {
      inputs: { ...inputs, eyebrow: 'Eyebrow', description: 'Description' },
    });

    expect(screen.getByText('Eyebrow')).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
  });

  it('should hide the eyebrow and description when omitted', async () => {
    const { container } = await render(ClickableCardComponent, { inputs });

    expect(container.querySelector('.eyebrow')).not.toBeInTheDocument();
    expect(container.querySelector('.description')).not.toBeInTheDocument();
  });

  it('should emphasize the label', async () => {
    await render(ClickableCardComponent, { inputs: { ...inputs, emphasized: true } });

    expect(screen.getByRole('heading')).toHaveClass('label', 'emphasized');
  });

  it('should project media before the content and free content after it', async () => {
    await render(
      `<hra-clickable-card label="Label" link="https://example.com">
        <span>Free content</span>
        <img hraClickableCardMedia alt="Media" src="" />
      </hra-clickable-card>`,
      { imports: [ClickableCardComponent] },
    );

    const link = screen.getByRole('link');
    expect(screen.getByAltText('Media').parentElement).toHaveClass('media');
    expect(screen.getByText('Free content').parentElement).toHaveClass('free-content');
    expect(link).toContainElement(screen.getByAltText('Media'));
    expect(link).toContainElement(screen.getByText('Free content'));
  });

  it('should show a decorative trailing icon when set', async () => {
    const { container } = await render(ClickableCardComponent, {
      inputs: { ...inputs, trailingIcon: 'arrow_right_alt' },
    });

    const icon = container.querySelector('.trailing-icon');
    expect(icon).toHaveTextContent('arrow_right_alt');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('should place the trailing icon at the end of the content', async () => {
    const { container } = await render(ClickableCardComponent, {
      inputs: { ...inputs, trailingIcon: 'arrow_right_alt', trailingIconPosition: 'end' },
    });

    expect(container.querySelector('.link')).toHaveClass('trailing-icon-end');
  });

  it('should hide the trailing icon by default', async () => {
    const { container } = await render(ClickableCardComponent, { inputs });

    expect(container.querySelector('.trailing-icon')).not.toBeInTheDocument();
  });

  it('should set the appearance class', async () => {
    const { container } = await render(ClickableCardComponent, { inputs: { ...inputs, appearance: 'elevated' } });

    expect(container).toHaveClass('hra-clickable-card-appearance-elevated');
  });
});
