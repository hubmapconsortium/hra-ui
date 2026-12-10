import { getRegistryCategory, getRegistryEntry } from './registry';
import { REGISTRY_CATEGORIES, REGISTRY_ENTRIES } from './static-data/parsed';
import registry from './static-data/registry.json';
import { RegistryEntrySchema, RegistrySchema } from './types/registry.schema';

describe('registry', () => {
  it('matches the schema', () => {
    expect(() => RegistrySchema.parse(registry)).not.toThrow();
  });

  it('has a long description for every digital object', () => {
    for (const { type, longDescription } of REGISTRY_ENTRIES) {
      if (type === 'digital-object') {
        expect(longDescription).toEqual(expect.any(String));
      }
    }
  });

  it('types entries that link to a page section as sections', () => {
    const mismatched = REGISTRY_ENTRIES.filter(({ type, link }) => (type === 'section') !== link.includes('#'));
    expect(mismatched.map(({ id }) => id)).toEqual([]);
  });

  it('starts the ids of standard operating procedures and their overviews with sop-', () => {
    const mismatched = REGISTRY_ENTRIES.filter(
      ({ id, type }) => (type === 'sop' || type === 'sop-overview') !== id.startsWith('sop-'),
    );
    expect(mismatched.map(({ id }) => id)).toEqual([]);
  });

  it('starts the ids of videos with video- and links them to YouTube watch pages', () => {
    const mismatched = REGISTRY_ENTRIES.filter(
      ({ id, type, link }) =>
        (type === 'video') !== id.startsWith('video-') ||
        (type === 'video') !== link.startsWith('https://www.youtube.com/watch?v='),
    );
    expect(mismatched.map(({ id }) => id)).toEqual([]);
  });

  it('starts the ids of data mirrors with mirror-', () => {
    const mismatched = REGISTRY_ENTRIES.filter(({ id, type }) => (type === 'mirror') !== id.startsWith('mirror-'));
    expect(mismatched.map(({ id }) => id)).toEqual([]);
  });

  it('accepts only DOI links as publications', () => {
    const entry = { id: 'test', type: 'page', label: 'Test', link: 'https://humanatlas.io' };
    const parse = (publication: string) => RegistryEntrySchema.safeParse({ ...entry, publications: [publication] });
    expect(parse('https://doi.org/10.1038/s41592-024-02563-5').success).toBe(true);
    expect(parse('https://humanatlas.io/publications').success).toBe(false);
  });

  it('limits short descriptions to 125 characters', () => {
    const entry = { id: 'test', type: 'page', label: 'Test', link: 'https://humanatlas.io' };
    const parse = (description: string) => RegistryEntrySchema.safeParse({ ...entry, description });
    expect(parse('a'.repeat(125)).success).toBe(true);
    expect(parse('a'.repeat(126)).success).toBe(false);
  });

  it('has unique category ids', () => {
    const ids = REGISTRY_CATEGORIES.map((category) => category.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('lists entries in id order', () => {
    const ids = REGISTRY_ENTRIES.map(({ id }) => id);
    expect(ids).toEqual([...ids].sort());
  });

  it('has unique entry ids', () => {
    const ids = REGISTRY_ENTRIES.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has a category for every entry category id', () => {
    for (const { category } of REGISTRY_ENTRIES) {
      if (category) {
        expect(() => getRegistryCategory(category)).not.toThrow();
      }
    }
  });

  it('has an entry for every related id', () => {
    for (const { related = [] } of REGISTRY_ENTRIES) {
      for (const id of related) {
        expect(() => getRegistryEntry(id)).not.toThrow();
      }
    }
  });

  it('supersedes only archived entries, by current entries', () => {
    for (const { status, supersededBy } of REGISTRY_ENTRIES) {
      if (supersededBy) {
        expect(status).toBe('archived');
        expect(getRegistryEntry(supersededBy).status).not.toBe('archived');
      }
    }
  });

  it('gets entries and categories by id', () => {
    expect(getRegistryEntry('ftu-explorer').shortLabel).toBe('FTU Explorer');
    expect(getRegistryCategory('apps').label).toBe('Apps');
  });

  it('throws for unknown ids', () => {
    expect(() => getRegistryEntry('unknown')).toThrow("Unknown registry entry 'unknown'");
    expect(() => getRegistryCategory('unknown')).toThrow("Unknown registry category 'unknown'");
  });
});
