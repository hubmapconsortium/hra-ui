import { GlossarySource, GlossaryTerm } from '../types/glossary.schema';
import { RegistryCategory, RegistryEntry } from '../types/registry.schema';

import { source, terms } from './glossary.json';
import { categories, entries } from './registry.json';

/** Registry categories */
export const REGISTRY_CATEGORIES = categories as RegistryCategory[];

/** Registry entries, one per HRA page or app */
export const REGISTRY_ENTRIES = entries as RegistryEntry[];

/** The published glossary version the terms are copied from */
export const GLOSSARY_SOURCE = source as GlossarySource;

/** Glossary terms from the Human Reference Atlas Standard Operating Procedures Glossary */
export const GLOSSARY_TERMS = terms as GlossaryTerm[];
