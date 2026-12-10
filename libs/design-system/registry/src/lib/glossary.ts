import { GLOSSARY_TERMS } from './static-data/parsed';
import { GlossaryTerm } from './types/glossary.schema';

/** Glossary terms by id */
const TERMS_BY_ID = new Map(GLOSSARY_TERMS.map((term) => [term.id, term]));

/**
 * Gets a glossary term
 *
 * @param id Term id
 * @returns The term
 * @throws If no term has the id
 */
export function getGlossaryTerm(id: string): GlossaryTerm {
  const term = TERMS_BY_ID.get(id);
  if (!term) {
    throw new Error(`Unknown glossary term '${id}'`);
  }
  return term;
}
