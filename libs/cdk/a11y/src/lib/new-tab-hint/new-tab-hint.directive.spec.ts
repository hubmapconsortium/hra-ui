import { render, screen } from '@testing-library/angular';
import { NewTabHintDirective } from './new-tab-hint.directive';

describe('NewTabHintDirective', () => {
  it('describes a link that opens in a new tab', async () => {
    await render('<a hraNewTabHint href="/docs" target="_blank">Docs</a>', { imports: [NewTabHintDirective] });

    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).toHaveAccessibleDescription('Opens in a new tab');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('keeps the hint out of the reading order', async () => {
    await render('<a hraNewTabHint href="/docs" target="_blank">Docs</a>', { imports: [NewTabHintDirective] });

    expect(screen.queryByText('Opens in a new tab')).not.toBeVisible();
  });

  it('describes links named with aria-label', async () => {
    await render('<a hraNewTabHint href="/docs" target="_blank" aria-label="Documentation">Docs</a>', {
      imports: [NewTabHintDirective],
    });

    expect(screen.getByRole('link', { name: 'Documentation' })).toHaveAccessibleDescription('Opens in a new tab');
  });

  it('announces the consumer descriptions before the hint', async () => {
    await render(
      `<span id="extra">PDF</span>
       <a hraNewTabHint href="/docs" target="_blank" aria-describedby="extra">Docs</a>`,
      { imports: [NewTabHintDirective] },
    );

    expect(screen.getByRole('link')).toHaveAccessibleDescription('PDF Opens in a new tab');
  });

  it.each([undefined, null, '_self', '_parent', '_top'])('adds no hint for target %s', async (target) => {
    await render('<a hraNewTabHint href="/docs" [target]="target">Docs</a>', {
      imports: [NewTabHintDirective],
      componentProperties: { target },
    });

    expect(screen.getByRole('link')).not.toHaveAttribute('aria-describedby');
  });

  it('follows target changes', async () => {
    const { rerender } = await render('<a hraNewTabHint href="/docs" [target]="target">Docs</a>', {
      imports: [NewTabHintDirective],
      componentProperties: { target: '_self' as string | null },
    });
    await rerender({ componentProperties: { target: '_blank' }, partialUpdate: true });

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAccessibleDescription('Opens in a new tab');

    await rerender({ componentProperties: { target: null }, partialUpdate: true });

    expect(link).not.toHaveAttribute('target');
    expect(link).not.toHaveAttribute('aria-describedby');
  });
});
