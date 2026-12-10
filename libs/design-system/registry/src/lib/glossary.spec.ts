import { getGlossaryTerm } from './glossary';
import { getRegistryEntry } from './registry';
import glossary from './static-data/glossary.json';
import { GLOSSARY_SOURCE, GLOSSARY_TERMS } from './static-data/parsed';
import { GlossarySchema } from './types/glossary.schema';

describe('glossary', () => {
  it('matches the schema', () => {
    expect(() => GlossarySchema.parse(glossary)).not.toThrow();
  });

  it('has a registry entry for its source', () => {
    expect(getRegistryEntry(GLOSSARY_SOURCE.entry).type).toBe('sop');
  });

  it('lists terms in id order', () => {
    const ids = GLOSSARY_TERMS.map(({ id }) => id);
    expect(ids).toEqual([...ids].sort());
  });

  it('has unique term ids', () => {
    const ids = GLOSSARY_TERMS.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has unique abbreviations', () => {
    const abbreviations = GLOSSARY_TERMS.flatMap(({ abbreviation }) => (abbreviation ? [abbreviation] : []));
    expect(new Set(abbreviations).size).toBe(abbreviations.length);
  });

  it('has a term for every see-also id', () => {
    for (const { id, seeAlso = [] } of GLOSSARY_TERMS) {
      for (const termId of seeAlso) {
        expect(termId).not.toBe(id);
        expect(() => getGlossaryTerm(termId)).not.toThrow();
      }
    }
  });

  it('has a registry entry for every related id', () => {
    for (const { related = [] } of GLOSSARY_TERMS) {
      for (const id of related) {
        expect(() => getRegistryEntry(id)).not.toThrow();
      }
    }
  });

  it('gets terms by id', () => {
    expect(getGlossaryTerm('functional-tissue-unit').abbreviation).toBe('FTU');
  });

  it('throws for unknown ids', () => {
    expect(() => getGlossaryTerm('unknown')).toThrow("Unknown glossary term 'unknown'");
  });
});
