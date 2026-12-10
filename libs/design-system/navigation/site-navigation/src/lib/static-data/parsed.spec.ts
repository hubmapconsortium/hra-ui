import { DocsNavigationCategory, DocsNavigationItem } from '../types/docs-navigation.schema';
import { DOCS_NAVIGATION_MENU } from './parsed';

describe('DOCS_NAVIGATION_MENU', () => {
  const categories = DOCS_NAVIGATION_MENU.filter((item): item is DocsNavigationCategory => item.type === 'category');
  const children = categories.flatMap((category) => category.children);

  it('links apps to their docs page', () => {
    const ftuExplorer = children.find((item) => item.label === 'Functional Tissue Unit Explorer');
    expect(ftuExplorer?.url).toBe('https://humanatlas.io/user-story/4');
  });

  it('shows icons on top-level items only', () => {
    const items = DOCS_NAVIGATION_MENU.filter((item): item is DocsNavigationItem => item.type === 'item');
    expect(items.every((item) => item.icon)).toBe(true);
    expect(children.some((item) => item.icon)).toBe(false);
  });
});
