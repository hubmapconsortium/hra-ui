import * as z from 'zod';

/** Docs Navigation Item */
export type DocsNavigationItem = z.infer<typeof DocsNavigationItemSchema>;

/** Docs Navigation Item Schema */
export const DocsNavigationItemSchema = z
  .object({
    type: z.literal('item'),
    label: z.string(),
    icon: z.string().optional(),
    url: z.string(),
  })
  .meta({ id: 'DocsNavigationItem' });

/** Docs Navigation Category */
export type DocsNavigationCategory = z.infer<typeof DocsNavigationCategorySchema>;

/** Docs Navigation Category Schema */
export const DocsNavigationCategorySchema = z
  .object({
    type: z.literal('category').optional(),
    label: z.string(),
    icon: z.string(),
    children: z.array(DocsNavigationItemSchema),
  })
  .meta({ id: 'DocsNavigationCategory' });

/** Docs Menu Items Array Type */
export type DocsMenuItems = z.infer<typeof DocsMenuItemsSchema>;

/** Docs Menu Items Array Schema */
export const DocsMenuItemsSchema = z
  .array(z.union([DocsNavigationCategorySchema, DocsNavigationItemSchema]))
  .meta({ id: 'DocsMenuItems' });

/** Docs navigation item that names a registry entry */
export type DocsNavigationItemRef = z.infer<typeof DocsNavigationItemRefSchema>;

/** Docs navigation item reference schema */
export const DocsNavigationItemRefSchema = z
  .object({
    type: z.literal('item'),
    id: z.string().describe('Registry entry id'),
  })
  .meta({ id: 'DocsNavigationItemRef' });

/** Docs navigation category that names a registry category and its entries */
export type DocsNavigationCategoryRef = z.infer<typeof DocsNavigationCategoryRefSchema>;

/** Docs navigation category reference schema */
export const DocsNavigationCategoryRefSchema = z
  .object({
    type: z.literal('category'),
    id: z.string().describe('Registry category id'),
    children: z.array(z.string()).describe('Registry entry ids'),
  })
  .meta({ id: 'DocsNavigationCategoryRef' });

/** Docs Navigation Menu */
export type DocsNavigationMenu = z.infer<typeof DocsNavigationMenuSchema>;

/** Docs Navigation Menu Schema */
export const DocsNavigationMenuSchema = z
  .object({
    $schema: z.string(),
    menuItems: z.array(z.union([DocsNavigationCategoryRefSchema, DocsNavigationItemRefSchema])),
  })
  .meta({ id: 'DocsNavigationMenu' });

export default DocsNavigationMenuSchema;
