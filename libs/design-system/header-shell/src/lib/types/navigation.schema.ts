import * as z from 'zod';

/** A navigation link */
export type HeaderShellLink = z.infer<typeof HeaderShellLinkSchema>;
/** Schema for a navigation link */
export const HeaderShellLinkSchema = z
  .object({
    label: z.string(),
    url: z.string().url(),
    external: z.boolean().optional(),
  })
  .meta({ id: 'HeaderShellLink' });

/** A group of links in a menu */
export type HeaderShellLinkGroup = z.infer<typeof HeaderShellLinkGroupSchema>;
/** Schema for a group of links in a menu */
export const HeaderShellLinkGroupSchema = z
  .object({
    label: z.string().optional(),
    items: HeaderShellLinkSchema.array(),
  })
  .meta({ id: 'HeaderShellLinkGroup' });

/** A navigation menu */
export type HeaderShellMenu = z.infer<typeof HeaderShellMenuSchema>;
/** Schema for a navigation menu */
export const HeaderShellMenuSchema = z
  .object({
    id: z.string(),
    label: z.string(),
    featured: HeaderShellLinkSchema.optional(),
    groups: HeaderShellLinkGroupSchema.array(),
  })
  .meta({ id: 'HeaderShellMenu' });

/** A top level navigation item: either a menu or a link */
export type HeaderShellNavigationItem = z.infer<typeof HeaderShellNavigationItemSchema>;
/** Schema for a top level navigation item */
export const HeaderShellNavigationItemSchema = z
  .union([HeaderShellMenuSchema, HeaderShellLinkSchema])
  .meta({ id: 'HeaderShellNavigationItem' });

/** A titled section of links, such as an app category in the apps menu */
export type HeaderShellSection = z.infer<typeof HeaderShellSectionSchema>;
/** Schema for a titled section of links */
export const HeaderShellSectionSchema = z
  .object({
    id: z.string(),
    label: z.string(),
    expanded: z.boolean().optional(),
    items: HeaderShellLinkSchema.array(),
  })
  .meta({ id: 'HeaderShellSection' });

/** Header shell navigation content */
export type HeaderShellNavigation = z.infer<typeof HeaderShellNavigationSchema>;
/** Schema for the header shell navigation content */
export const HeaderShellNavigationSchema = z
  .object({
    $schema: z.string(),
    items: HeaderShellNavigationItemSchema.array(),
    apps: HeaderShellSectionSchema.array(),
  })
  .meta({ id: 'HeaderShellNavigation' });

export default HeaderShellNavigationSchema;
