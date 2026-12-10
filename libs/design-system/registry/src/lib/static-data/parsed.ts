import { RegistryCategory, RegistryEntry } from '../types/registry.schema';

import { categories, entries } from './registry.json';

/** Registry categories */
export const REGISTRY_CATEGORIES = categories as RegistryCategory[];

/** Registry entries, one per HRA page or app */
export const REGISTRY_ENTRIES = entries as RegistryEntry[];
