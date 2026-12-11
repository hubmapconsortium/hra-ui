import { render, screen } from '@testing-library/angular';
import { ClickableCardComponent } from './clickable-card.component';

describe('ClickableCardComponent', () => {
  const inputs = { label: 'Label', link: 'https://example.com' };

  it('should name the link with the label inside a level 3 heading', async () => {
    await render(ClickableCardComponent, { inputs });

    const heading = screen.getByRole('heading', { level: 3, name: 'Label' });
    const link = screen.getByRole('link', { name: 'Label' });
    expect(heading).toContainElement(link);
    expect(link).toHaveAttribute('href', 'https://example.com');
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

  it('should not describe internal links', async () => {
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

  it('should project media before the content and free content after it', async () => {
    await render(
      `<hra-clickable-card label="Label" link="https://example.com">
        <span>Free content</span>
        <img hraClickableCardMedia alt="Media" src="" />
      </hra-clickable-card>`,
      { imports: [ClickableCardComponent] },
    );

    expect(screen.getByAltText('Media').parentElement).toHaveClass('media');
    expect(screen.getByText('Free content').parentElement).toHaveClass('free-content');
  });

  it('should show a decorative trailing icon when set', async () => {
    const { container } = await render(ClickableCardComponent, {
      inputs: { ...inputs, trailingIcon: 'arrow_right_alt' },
    });

    const icon = container.querySelector('.trailing-icon');
    expect(icon).toHaveTextContent('arrow_right_alt');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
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
