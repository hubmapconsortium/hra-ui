import { ActivatedRouteSnapshot } from '@angular/router';
import { getDashboardCrumbs, getDashboardTitle } from './app.routes';

jest.mock('vega-embed', () => ({}));

describe('dashboard page routes', () => {
  function createRoute(dashboard: string): ActivatedRouteSnapshot {
    return { params: { dashboard } } as unknown as ActivatedRouteSnapshot;
  }

  it('titles a dashboard page after its breadcrumb', () => {
    expect(getDashboardTitle(createRoute('experimental-data'))).toBe('Experimental Data Dashboard');
  });

  it('falls back to a generic title for unknown pages', () => {
    expect(getDashboardTitle(createRoute('unknown'))).toBe('Dashboard');
  });

  it('adds the page breadcrumb after the base breadcrumbs', () => {
    expect(getDashboardCrumbs(createRoute('data'))).toEqual([
      { name: 'Apps', route: 'https://apps.humanatlas.io' },
      { name: 'Dashboard', route: '/' },
      { name: 'Data' },
    ]);
  });

  it('returns no breadcrumbs for unknown pages', () => {
    expect(getDashboardCrumbs(createRoute('unknown'))).toBeUndefined();
  });
});
