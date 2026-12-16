import { ActivatedRouteSnapshot, Route } from '@angular/router';
import { DashboardComponentOutletComponent } from '@hra-ui/dashboard';
import { dashboardCanActivate } from './shared/guards/dashboard.guard';
import { dashboardDataResolver } from './shared/resolvers/dashboard-data/dashboard-data.resolver';
import { yamlFileResolver } from './shared/resolvers/yaml-file/yaml-file.resolver';
import { BreadcrumbItem } from '@hra-ui/design-system/buttons/breadcrumbs';

/** Index spec file URL */
const INDEX_SPEC_URL = 'https://cdn.humanatlas.io/hra-dashboard-data/dashboards/index.yaml';

/** Base route breadcrumb item */
const BASE_ROUTE_CRUMB: BreadcrumbItem[] = [
  {
    name: 'Apps',
    route: 'https://apps.humanatlas.io',
  },
  {
    name: 'Dashboard',
    route: '/',
  },
];

/** Dashboard page specific breadcrumb items */
const DASHBOARD_PAGE_CRUMBS: Record<string, BreadcrumbItem> = {
  data: { name: 'Data' },
  usage: { name: 'Usage' },
  publications: { name: 'Publications' },
  'experimental-data': { name: 'Experimental Data' },
  'diversity-and-inclusion': { name: 'Diversity and Inclusion' },
};

/**
 * Gets the breadcrumb item for a dashboard page
 * @param route Dashboard page route
 * @returns The page's breadcrumb item, or undefined for unknown pages
 */
function getDashboardCrumb(route: ActivatedRouteSnapshot): BreadcrumbItem | undefined {
  return DASHBOARD_PAGE_CRUMBS[route.params['dashboard']];
}

/**
 * Gets the breadcrumbs for a dashboard page
 * @param route Dashboard page route
 * @returns The page's breadcrumbs, or undefined for unknown pages
 */
export function getDashboardCrumbs(route: ActivatedRouteSnapshot): BreadcrumbItem[] | undefined {
  const crumb = getDashboardCrumb(route);
  return crumb && [...BASE_ROUTE_CRUMB, crumb];
}

/**
 * Gets the title of a dashboard page, for example `Data Dashboard`
 * @param route Dashboard page route
 * @returns The page title
 */
export function getDashboardTitle(route: ActivatedRouteSnapshot): string {
  const crumb = getDashboardCrumb(route);
  return crumb ? `${crumb.name} Dashboard` : 'Dashboard';
}

/** Application routes definition */
export const appRoutes: Route[] = [
  {
    path: '',
    component: DashboardComponentOutletComponent,
    resolve: {
      spec: yamlFileResolver(INDEX_SPEC_URL),
    },
    data: {
      crumbs: [
        { name: 'Apps', route: 'https://apps.humanatlas.io' },
        {
          name: 'Dashboard',
        },
      ] satisfies BreadcrumbItem[],
    },
  },
  {
    path: ':dashboard',
    title: getDashboardTitle,
    component: DashboardComponentOutletComponent,
    canActivate: [dashboardCanActivate(INDEX_SPEC_URL)],
    resolve: {
      spec: dashboardDataResolver(INDEX_SPEC_URL),
      crumbs: getDashboardCrumbs,
    },
  },
  { path: '**', redirectTo: '/' },
];
