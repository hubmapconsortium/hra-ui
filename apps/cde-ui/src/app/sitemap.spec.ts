import { load } from 'js-yaml';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { StudiesSchema } from './schemas/studies/studies.schema';

const STUDIES_PATH = join(__dirname, '../../public/assets/data/gallery/studies.yaml');
const SITEMAP_PATH = join(__dirname, '../../../apps.humanatlas.io/public/sitemap.xml');
const GALLERY_URL = 'https://apps.humanatlas.io/cde/gallery';

function getStudyUrls(): string[] {
  const { studies } = StudiesSchema.parse(load(readFileSync(STUDIES_PATH, 'utf-8')));
  return studies.map(({ slug }) => `${GALLERY_URL}/${slug}`);
}

function getSitemapUrls(): string[] {
  const sitemap = readFileSync(SITEMAP_PATH, 'utf-8');
  return Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => url);
}

describe('apps.humanatlas.io sitemap.xml', () => {
  it('should list every gallery study page', () => {
    expect(getSitemapUrls()).toEqual(expect.arrayContaining(getStudyUrls()));
  });
});
