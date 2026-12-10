import { getRegistryCategory, getRegistryEntry } from '@hra-ui/design-system/registry';
import { DocsMenuItems, DocsNavigationMenu } from '../types/docs-navigation.schema';

import { menuItems } from './docs-navigation.json';

/**
 * Gets the docs link of a registry entry, or its link when it has no docs link
 *
 * @param id Registry entry id
 * @returns The link
 */
function getDocsUrl(id: string): string {
  const { link, docsLink } = getRegistryEntry(id);
  return docsLink ?? link;
}

/** Docs Navigation Menu */
export const DOCS_NAVIGATION_MENU: DocsMenuItems = (menuItems as DocsNavigationMenu['menuItems']).map((item) => {
  if (item.type === 'category') {
    const { label, icon } = getRegistryCategory(item.id);
    const children = item.children.map((id) => ({
      type: 'item' as const,
      label: getRegistryEntry(id).label,
      url: getDocsUrl(id),
    }));
    return { type: 'category', label, icon, children };
  }

  const { label, icon } = getRegistryEntry(item.id);
  return { type: 'item', label, icon, url: getDocsUrl(item.id) };
});
