import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideAnalytics } from '@hra-ui/common/analytics';
import { render, screen } from '@testing-library/angular';
import { provideMarkdown } from 'ngx-markdown';
import { CalloutComponent } from './callout.component';

describe('CalloutComponent', () => {
  async function setup(inputs: Record<string, unknown> = {}) {
    return render(CalloutComponent, {
      providers: [provideMarkdown(), provideHttpClient(), provideHttpClientTesting(), provideAnalytics()],
      inputs: { description: 'Read the [developer docs](https://example.com).', ...inputs },
    });
  }

  it('should render the description as markdown', async () => {
    await setup();
    expect(await screen.findByRole('link', { name: 'developer docs' })).toBeInTheDocument();
  });

  it('should show the info icon by default, hidden from assistive technology', async () => {
    const { container } = await setup();
    const icon = container.querySelector('mat-icon');
    expect(icon).toHaveAttribute('fontIcon', 'info');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('should not render a link for the icon', async () => {
    await setup({ description: 'Plain text' });
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('should bind colors and border width to custom properties', async () => {
    const { fixture } = await setup({
      backgroundColor: '#ffffff',
      textColor: '#000000',
      iconColor: '#ff0000',
      borderWidth: '0px',
    });
    const host = fixture.nativeElement as HTMLElement;
    expect(host.style.getPropertyValue('--hra-callout-background-color')).toBe('#ffffff');
    expect(host.style.getPropertyValue('--hra-callout-text-color')).toBe('#000000');
    expect(host.style.getPropertyValue('--hra-callout-icon-color')).toBe('#ff0000');
    expect(host.style.getPropertyValue('--hra-callout-border-width')).toBe('0px');
  });
});
