import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { HeaderShellDrawerMenuComponent } from './drawer-menu.component';

describe('HeaderShellDrawerMenuComponent', () => {
  const items = [
    {
      id: 'portals',
      label: 'Data portals',
      expanded: true,
      items: [{ label: 'Portal', url: 'https://example.com/portal', external: true }],
    },
    { id: 'more', label: 'More', items: [{ label: 'Hidden', url: 'https://example.com/hidden' }] },
    { label: 'Docs', url: 'https://example.com/docs' },
  ];

  it('renders sections and links', async () => {
    await render(HeaderShellDrawerMenuComponent, { inputs: { items } });

    expect(screen.getByRole('button', { name: 'Data portals' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'More' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', 'https://example.com/docs');
  });

  it('keeps one section open at a time', async () => {
    await render(HeaderShellDrawerMenuComponent, { inputs: { items } });

    await userEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(screen.getByRole('button', { name: 'More' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Data portals' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens external links in a new tab and says so', async () => {
    await render(HeaderShellDrawerMenuComponent, { inputs: { items } });

    const link = screen.getByRole('link', { name: /Portal/ });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveTextContent('(opens in a new tab)');
  });

  it('emits clicked links', async () => {
    const linkClick = jest.fn();
    await render(HeaderShellDrawerMenuComponent, { inputs: { items }, on: { linkClick } });

    const link = screen.getByRole('link', { name: 'Docs' });
    link.addEventListener('click', (event) => event.preventDefault());
    await userEvent.click(link);
    expect(linkClick).toHaveBeenCalledWith(items[2]);
  });
});
