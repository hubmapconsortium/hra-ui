import { render } from '@testing-library/angular';
import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  it('should create', async () => {
    const { fixture } = await render(ButtonComponent, {
      componentInputs: {
        label: 'Click Me',
        href: 'https://example.com',
        type: 'default',
        variant: 'primary',
        size: 'medium',
        disabled: false,
        icon: 'home',
      },
    });

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the button with correct label', async () => {
    const { getByText } = await render(ButtonComponent, {
      componentInputs: {
        label: 'Click Me',
        href: 'https://example.com',
      },
    });

    expect(getByText('Click Me')).toBeTruthy();
  });

  it('should open the link in a new tab by default', async () => {
    const { getByRole } = await render(ButtonComponent, {
      componentInputs: {
        label: 'Click Me',
        href: 'https://example.com',
      },
    });

    const link = getByRole('link', { name: 'Click Me' });
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('should open the link in the same tab when not external', async () => {
    const { getByRole } = await render(ButtonComponent, {
      componentInputs: {
        label: 'Click Me',
        href: '/teaching',
        type: 'cta',
        external: false,
      },
    });

    expect(getByRole('link', { name: /Click Me/ })).not.toHaveAttribute('target');
  });
});
