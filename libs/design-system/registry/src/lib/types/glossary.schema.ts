import * as z from 'zod';

import { RegistryIdSchema } from './registry.schema';

/** Schema for a DOI link */
const DoiLinkSchema = z.string().regex(/^https:\/\/doi\.org\/\S+$/);

/** The published glossary version the terms are copied from */
export type GlossarySource = z.infer<typeof GlossarySourceSchema>;

/** Schema for the glossary source */
export const GlossarySourceSchema = z
  .object({
    entry: RegistryIdSchema.describe("Id of the glossary's registry entry, which links its concept DOI"),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    link: DoiLinkSchema.describe("This version's DOI link"),
    published: z.iso.date(),
    license: z.string(),
    licenseLink: z.url(),
    citation: z.string(),
  })
  .meta({ id: 'GlossarySource' });

/** A glossary term */
export type GlossaryTerm = z.infer<typeof GlossaryTermSchema>;

/** Schema for a glossary term */
export const GlossaryTermSchema = z
  .object({
    id: RegistryIdSchema.describe('The term in kebab-case'),
    term: z.string().describe('The term as the glossary writes it, without its abbreviation'),
    abbreviation: z.string().optional().describe('Abbreviation to spell out at first use, such as "FTU"'),
    definition: z.string().describe("The glossary's definition, verbatim, as plain text"),
    seeAlso: RegistryIdSchema.array().optional().describe('Ids of related glossary terms'),
    related: RegistryIdSchema.array().optional().describe('Ids of related registry entries'),
  })
  .meta({ id: 'GlossaryTerm' });

/** The glossary */
export type Glossary = z.infer<typeof GlossarySchema>;

/** Schema for the glossary */
export const GlossarySchema = z
  .object({
    $schema: z.string(),
    source: GlossarySourceSchema,
    terms: GlossaryTermSchema.array(),
  })
  .meta({ id: 'Glossary' });

export default GlossarySchema;
