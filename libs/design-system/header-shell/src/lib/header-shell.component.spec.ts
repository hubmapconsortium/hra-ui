import { BreakpointObserver } from '@angular/cdk/layout';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { fireEvent, render, screen, within } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { BehaviorSubject } from 'rxjs';
import { HeaderShellComponent } from './header-shell.component';

describe('HeaderShellComponent', () => {
  const breakpoint = new BehaviorSubject({ matches: true, breakpoints: {} });
  const providers = [
    provideHttpClient(),
    provideHttpClientTesting(),
    { provide: BreakpointObserver, useValue: { observe: () => breakpoint } },
  ];

  beforeEach(() => breakpoint.next({ matches: true, breakpoints: {} }));

  it('shows the navigation in order, then the apps button', async () => {
    await render(HeaderShellComponent, { providers });

    const nav = screen.getByRole('navigation', { name: 'Main' });
    const labels = Array.from(nav.querySelectorAll('a, button'), (el) => el.textContent?.trim());
    expect(labels).toEqual(['Data', 'About', 'Training', 'Help & Documentation']);
    expect(screen.getByRole('link', { name: 'Help & Documentation' })).toHaveAttribute(
      'href',
      'https://docs.humanatlas.io/',
    );
    expect(screen.getByRole('button', { name: 'Apps' })).toBeInTheDocument();
  });

  it('toggles a menu', async () => {
    await render(HeaderShellComponent, { providers });
    const data = screen.getByRole('button', { name: 'Data' });

    await userEvent.click(data);
    expect(data).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(data);
    expect(data).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens the apps menu with HRA apps expanded and sorted', async () => {
    await render(HeaderShellComponent, { providers });
    const apps = screen.getByRole('button', { name: 'Apps' });

    await userEvent.click(apps);
    expect(apps).toHaveAttribute('aria-expanded', 'true');

    const drawer = screen.getByRole('navigation', { name: 'Apps' });
    const sections = within(drawer).getAllByRole('button', { expanded: true });
    expect(sections.map((el) => el.textContent?.trim())).toEqual(['HRA apps']);
    const links = within(drawer)
      .getAllByRole('link')
      .map((el) => el.textContent?.trim());
    expect(links.slice(0, 3)).toEqual(['APIs', 'App Library', 'ASCT+B Reporter']);

    await userEvent.click(apps);
    expect(screen.queryByRole('navigation', { name: 'Apps' })).not.toBeInTheDocument();
  });

  it('closes the drawers from the scrim and the Escape key', async () => {
    await render(HeaderShellComponent, { providers });
    const apps = screen.getByRole('button', { name: 'Apps' });

    await userEvent.click(apps);
    await userEvent.click(screen.getByTestId('header-shell-scrim'));
    expect(apps).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(apps);
    fireEvent.keyDown(document.body, { key: 'Escape', keyCode: 27 });
    expect(apps).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows the local navigation below 960px and closes it at 960px', async () => {
    breakpoint.next({ matches: false, breakpoints: {} });
    const { fixture } = await render(HeaderShellComponent, { providers });
    const menu = screen.getByRole('button', { name: 'Menu' });

    await userEvent.click(menu);
    const drawer = screen.getByRole('navigation', { name: 'Menu' });
    expect(within(drawer).getByRole('link', { name: 'Help & Documentation' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Apps' }));
    expect(menu).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(menu);
    breakpoint.next({ matches: true, breakpoints: {} });
    fixture.detectChanges();
    expect(menu).toHaveAttribute('aria-expanded', 'false');
  });

  it('dismisses the call to action', async () => {
    const { fixture } = await render(HeaderShellComponent, {
      providers,
      inputs: { cta: { action: 'Learn more', description: 'News', url: 'https://example.com' } },
    });

    await userEvent.click(screen.getByRole('button', { name: /hide the call to action/i }));
    expect(fixture.componentInstance.ctaDismissed()).toBe(true);
  });

  it('shows breadcrumbs and a progress bar', async () => {
    await render(HeaderShellComponent, {
      providers,
      inputs: { breadcrumbs: [{ name: 'Apps', route: 'https://apps.humanatlas.io/' }, { name: 'Page' }], progress: 40 },
    });

    expect(screen.getByRole('link', { name: 'Apps' })).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '40');
  });

  it('places projected actions before the apps button', async () => {
    @Component({
      imports: [HeaderShellComponent],
      template: `<hra-header-shell><button type="button">Help</button></hra-header-shell>`,
    })
    class HostComponent {}

    await render(HostComponent, { providers });
    const help = screen.getByRole('button', { name: 'Help' });
    const apps = screen.getByRole('button', { name: 'Apps' });
    expect(help.compareDocumentPosition(apps) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
