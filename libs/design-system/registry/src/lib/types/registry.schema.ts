import * as z from 'zod';

/** Schema for a registry id: lowercase words separated by hyphens */
export const RegistryIdSchema = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

/** A category that groups registry entries */
export type RegistryCategory = z.infer<typeof RegistryCategorySchema>;

/** Schema for a registry category */
export const RegistryCategorySchema = z
  .object({
    id: RegistryIdSchema,
    label: z.string(),
    description: z.string().optional(),
    icon: z.string(),
  })
  .meta({ id: 'RegistryCategory' });

/** What kind of thing a registry entry is */
export type RegistryEntryType = z.infer<typeof RegistryEntryTypeSchema>;

/** Schema for a registry entry type */
export const RegistryEntryTypeSchema = z
  .enum([
    'page',
    'section',
    'app',
    'web-component',
    'digital-object',
    'dataset',
    'data-package',
    'website',
    'mirror',
    'sop',
    'sop-overview',
    'video',
  ])
  .meta({ id: 'RegistryEntryType' });

/** A link to a GitHub repository, folder, or file */
export type RegistryGithubLink = z.infer<typeof RegistryGithubLinkSchema>;

/** Schema for a GitHub link */
export const RegistryGithubLinkSchema = z
  .object({
    label: z.string().describe('Link text, such as "Source code" or "Embedding guide"'),
    url: z.url(),
  })
  .meta({ id: 'RegistryGithubLink' });

/** An HRA page or app */
export type RegistryEntry = z.infer<typeof RegistryEntrySchema>;

/** Schema for a registry entry */
export const RegistryEntrySchema = z
  .object({
    id: RegistryIdSchema,
    type: RegistryEntryTypeSchema,
    label: z.string(),
    shortLabel: z.string().optional().describe('Shorter label for tight spaces, such as "FTU Explorer"'),
    description: z
      .string()
      .max(125)
      .optional()
      .describe('One sentence of 125 characters or fewer for menus, cards, tables, and page metadata'),
    longDescription: z.string().optional().describe('Verbatim tooltip text from the Knowledge Graph Explorer'),
    link: z
      .url()
      .describe(
        "The page, the section's anchor link, the app's own URL, the mirror's home page, the document's DOI or link, or the video's YouTube watch page",
      ),
    docsLink: z.url().optional().describe("The app's documentation page"),
    githubLinks: RegistryGithubLinkSchema.array().optional(),
    publications: z
      .string()
      .regex(/^https:\/\/doi\.org\/\S+$/)
      .array()
      .optional()
      .describe('DOI links to publications, such as https://doi.org/10.1038/s41592-024-02563-5'),
    related: RegistryIdSchema.array().optional().describe('Ids of related entries, such as the app a page documents'),
    category: RegistryIdSchema.optional().describe('Id of the main category, for HRA entries only'),
    icon: z.string().optional(),
    screenshot: z.string().optional(),
    logo: z.string().optional().describe("Collaborator's logo"),
    external: z.boolean().optional().describe('Whether the link leaves the HRA sites'),
    status: z
      .enum(['preview', 'archived'])
      .optional()
      .describe(
        'preview: a pilot or prototype, removed when released; archived: a past preview, or a re-recorded video that release notes name, kept as a historical snapshot',
      ),
    supersededBy: RegistryIdSchema.optional().describe('Id of the current entry that replaced this archived entry'),
    restricted: z.boolean().optional().describe('Whether the link needs a password or sign-in'),
  })
  .meta({ id: 'RegistryEntry' });

/** The page and app registry */
export type Registry = z.infer<typeof RegistrySchema>;

/** Schema for the page and app registry */
export const RegistrySchema = z
  .object({
    $schema: z.string(),
    categories: RegistryCategorySchema.array(),
    entries: RegistryEntrySchema.array(),
  })
  .meta({ id: 'Registry' });

export default RegistrySchema;
