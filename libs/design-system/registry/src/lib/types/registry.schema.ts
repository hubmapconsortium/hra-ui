import * as z from 'zod';

/** Schema for a registry id: lowercase words separated by hyphens */
const RegistryIdSchema = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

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

/** An HRA page or app */
export type RegistryEntry = z.infer<typeof RegistryEntrySchema>;

/** Schema for a registry entry */
export const RegistryEntrySchema = z
  .object({
    id: RegistryIdSchema,
    label: z.string(),
    shortLabel: z.string().optional().describe('Shorter label for tight spaces, such as "FTU Explorer"'),
    description: z.string().optional(),
    link: z.url().describe("The page, or the app's own URL"),
    docsLink: z.url().optional().describe("The app's documentation page"),
    githubLink: z.url().optional().describe('Source code on GitHub'),
    publications: z
      .string()
      .regex(/^https:\/\/doi\.org\/\S+$/)
      .array()
      .optional()
      .describe('DOI links to publications, such as https://doi.org/10.1038/s41592-024-02563-5'),
    related: RegistryIdSchema.array().optional().describe('Ids of related entries, such as the app a page documents'),
    category: RegistryIdSchema.optional().describe('Id of the main category'),
    icon: z.string().optional(),
    screenshot: z.string().optional(),
    logo: z.string().optional().describe("Collaborator's logo"),
    external: z.boolean().optional().describe('Whether the link leaves the HRA sites'),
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
