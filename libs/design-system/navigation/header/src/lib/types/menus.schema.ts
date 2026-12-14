import * as z from 'zod';

/** A menu item */
export type MenuItem = z.infer<typeof MenuItemSchema>;
/** Schema for a menu item */
export const MenuItemSchema = z
  .object({
    type: z.literal('item'),
    label: z.string(),
    url: z.string().url(),
    external: z.boolean().optional(),
    target: z.string().optional(),
  })
  .meta({ id: 'HeaderMenuItem' });

/** A menu divider */
export type MenuDivider = z.infer<typeof MenuDividerSchema>;
/** Schema for a menu divider */
export const MenuDividerSchema = z
  .object({
    type: z.literal('divider'),
  })
  .meta({ id: 'HeaderMenuDivider' });

/** A menu subgroup */
export type MenuSubGroup = z.infer<typeof MenuSubGroupSchema>;
/** Schema for a menu subgroup */
export const MenuSubGroupSchema = z
  .object({
    type: z.literal('subgroup'),
    label: z.string(),
    items: MenuItemSchema.array(),
  })
  .meta({ id: 'HeaderMenuSubGroup' });

/** A menu group */
export type MenuGroup = z.infer<typeof MenuGroupSchema>;
/** Schema for a menu group */
export const MenuGroupSchema = z
  .object({
    type: z.literal('group'),
    label: z.string(),
    description: z.string().optional(),
    url: z.string().url(),
    external: z.boolean().optional(),
    target: z.string().optional(),
    items: z.union([MenuSubGroupSchema, MenuItemSchema]).array().optional(),
  })
  .meta({ id: 'HeaderMenuGroup' });

/** A menu */
export type Menu = z.infer<typeof MenuSchema>;
/** Schema for a menu */
export const MenuSchema = z
  .object({
    type: z.literal('menu'),
    id: z.string(),
    label: z.string(),
    items: z.union([MenuGroupSchema, MenuDividerSchema]).array(),
  })
  .meta({ id: 'HeaderMenu' });

/** A top-level link shown alongside the menus */
export type MenuLink = z.infer<typeof MenuLinkSchema>;
/** Schema for a top-level link */
export const MenuLinkSchema = z
  .object({
    type: z.literal('link'),
    id: z.string(),
    label: z.string(),
    url: z.string().url(),
    external: z.boolean().optional(),
  })
  .meta({ id: 'HeaderMenuLink' });

/** Multiple menus */
export type Menus = z.infer<typeof MenusSchema>;
/** Schema for multiple menus */
export const MenusSchema = z
  .object({
    $schema: z.string(),
    menus: z.union([MenuSchema, MenuLinkSchema]).array(),
  })
  .meta({ id: 'HeaderMenus' });

export default MenusSchema;
