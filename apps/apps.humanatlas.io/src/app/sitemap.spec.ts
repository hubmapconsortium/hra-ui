import { Route } from '@angular/router';
import { NotFoundPageComponent } from '@hra-ui/design-system/error-pages/not-found-page';
import { ServerErrorPageComponent } from '@hra-ui/design-system/error-pages/server-error-page';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { appRoutes } from './app.routes';

jest.mock('rapidoc', () => ({}));
jest.mock('vega-embed', () => ({}));

const PUBLIC_DIR = join(__dirname, '../../public');
const SITE_URL = 'https://apps.humanatlas.io';
const ERROR_PAGES: unknown[] = [NotFoundPageComponent, ServerErrorPageComponent];

function readPublicFile(path: string): string {
  return readFileSync(join(PUBLIC_DIR, path), 'utf-8');
}

function isPageRoute(route: Route): boolean {
  return (
    route.component !== undefined &&
    !ERROR_PAGES.includes(route.component) &&
    route.canActivate === undefined &&
    route.resolve === undefined
  );
}

function getPagePaths(routes: Route[], parentPath = ''): string[] {
  return routes.flatMap((route) => {
    const path = [parentPath, route.path].filter(Boolean).join('/');
    const childPaths = getPagePaths(route.children ?? [], path);
    return isPageRoute(route) ? [path, ...childPaths] : childPaths;
  });
}

function getPageUrls(): string[] {
  return getPagePaths(appRoutes).map((path) => (path ? `${SITE_URL}/${path}/` : `${SITE_URL}/`));
}

function getSitemapUrls(): string[] {
  return Array.from(readPublicFile('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => url);
}

describe('sitemap.xml', () => {
  it('should list every page route', () => {
    expect(getSitemapUrls()).toEqual(expect.arrayContaining(getPageUrls()));
  });
});

describe('robots.txt', () => {
  it('should point crawlers to the sitemap', () => {
    expect(readPublicFile('robots.txt')).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
