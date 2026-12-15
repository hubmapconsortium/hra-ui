import { Route } from '@angular/router';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { appRoutes } from './app.routes';

const PUBLIC_DIR = join(__dirname, '../../public');
const SITE_URL = 'https://docs.humanatlas.io';

function readPublicFile(path: string): string {
  return readFileSync(join(PUBLIC_DIR, path), 'utf-8');
}

function isPageRoute(route: Route): boolean {
  return route.component !== undefined && route.canActivate === undefined && route.path !== '**';
}

function getPageUrls(): string[] {
  return appRoutes.filter(isPageRoute).map((route) => `${SITE_URL}/${route.path ?? ''}`);
}

function getSitemapUrls(): string[] {
  return Array.from(readPublicFile('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => url);
}

describe('sitemap.xml', () => {
  it('should list every page route', () => {
    expect(getSitemapUrls().sort()).toEqual(getPageUrls().sort());
  });
});

describe('robots.txt', () => {
  it('should point crawlers to the sitemap', () => {
    expect(readPublicFile('robots.txt')).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
