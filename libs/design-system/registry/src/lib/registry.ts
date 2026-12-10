import { REGISTRY_CATEGORIES, REGISTRY_ENTRIES } from './static-data/parsed';
import { RegistryCategory, RegistryEntry } from './types/registry.schema';

/** Registry categories by id */
const CATEGORIES_BY_ID = new Map(REGISTRY_CATEGORIES.map((category) => [category.id, category]));

/** Registry entries by id */
const ENTRIES_BY_ID = new Map(REGISTRY_ENTRIES.map((entry) => [entry.id, entry]));

/**
 * Gets a registry category
 *
 * @param id Category id
 * @returns The category
 * @throws If no category has the id
 */
export function getRegistryCategory(id: string): RegistryCategory {
  const category = CATEGORIES_BY_ID.get(id);
  if (!category) {
    throw new Error(`Unknown registry category '${id}'`);
  }
  return category;
}

/**
 * Gets a registry entry
 *
 * @param id Entry id
 * @returns The entry
 * @throws If no entry has the id
 */
export function getRegistryEntry(id: string): RegistryEntry {
  const entry = ENTRIES_BY_ID.get(id);
  if (!entry) {
    throw new Error(`Unknown registry entry '${id}'`);
  }
  return entry;
}
