import { ContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/** Type for table variant */
export type TableVariant = z.infer<typeof TableVariantSchema>;

/** Schema for table variant */
export const TableVariantSchema = z.enum(['alternating', 'divider', 'basic']).meta({ id: 'TableVariant' });

/**
 * Type for a single table row.
 * Rows built at runtime (e.g. by the venues table) can hold dates, which JSON content and JSON schemas can't.
 */
export type TableRow = Record<string, z.infer<typeof TableRowSchema>[string] | Date>;

/** Schema for a single table row */
export const TableRowSchema = z
  .record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.array(z.any())]))
  .meta({ id: 'TableRow' });

/** Type for Text Column */
export type TextColumnType = z.infer<typeof TextColumnTypeSchema>;

/** Schema for Text Column */
export const TextColumnTypeSchema = z
  .object({
    type: z.literal('text'),
  })
  .meta({ id: 'TextColumnType' });

/** Type for Date Column */
export type DateColumnType = z.infer<typeof DateColumnTypeSchema>;

/** Schema for Date Column */
export const DateColumnTypeSchema = z
  .object({
    type: z.literal('date'),
  })
  .meta({ id: 'DateColumnType' });

/** Type for Numeric Column */
export type NumericColumnType = z.infer<typeof NumericColumnTypeSchema>;

/** Schema for Numeric Column */
export const NumericColumnTypeSchema = z
  .object({
    type: z.literal('numeric'),
    computeTotal: z.boolean().optional(),
    // TODO add format
  })
  .meta({ id: 'NumericColumnType' });

/** Type for Markdown Column */
export type MarkdownColumnType = z.infer<typeof MarkdownColumnTypeSchema>;

/** Schema for Markdown Column */
export const MarkdownColumnTypeSchema = z
  .object({
    type: z.literal('markdown'),
  })
  .meta({ id: 'MarkdownColumnType' });

/** Type for Icon Column */
export type IconColumnType = z.infer<typeof IconColumnTypeSchema>;

/** Schema for Icon Column */
export const IconColumnTypeSchema = z
  .object({
    type: z.literal('icon'),
    icon: z.string(),
    tooltip: z.string().optional(),
  })
  .meta({ id: 'IconColumnType' });

/** Type for Link Column */
export type LinkColumnType = z.infer<typeof LinkColumnTypeSchema>;

/** Schema for Link Column */
export const LinkColumnTypeSchema = z
  .object({
    type: z.literal('link'),
    urlColumn: z.string(),
    internal: z.boolean().optional(),
  })
  .meta({ id: 'LinkColumnType' });

/** Type for MenuButton Column */
export type MenuButtonColumnType = z.infer<typeof MenuButtonColumnTypeSchema>;

/** Schema for MenuButton Column */
export const MenuButtonColumnTypeSchema = z
  .object({
    type: z.literal('menu'),
    icon: z.string(),
    options: z.string(),
    tooltip: z.string().optional(),
  })
  .meta({ id: 'MenuButtonColumnType' });

/** Type for DataExploration Column */
export type DataExplorationColumnType = z.infer<typeof DataExplorationColumnTypeSchema>;

/** Schema for DataExploration Column */
export const DataExplorationColumnTypeSchema = z
  .object({
    type: z.literal('dataExploration'),
    label: z.string().optional(),
    icon: z.string().optional(),
    external: z.boolean().optional(),
    titleColumn: z.string().optional(),
    imageUrlColumn: z.string().optional(),
  })
  .meta({ id: 'DataExplorationColumnType' });

/** Type for MenuOptions Column */
export type MenuOptionsType = z.infer<typeof MenuOptionsTypeSchema>;

/** Schema for MenuOptions Column */
export const MenuOptionsTypeSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    icon: z.string(),
    description: z.string().optional(),
    url: z.string().url().optional(),
  })
  .meta({ id: 'MenuOptionsType' });

/** Union of Schema Types for Simple Columns */
export const SimpleTableColumnTypeSchema = z.union([
  TextColumnTypeSchema.shape.type,
  DateColumnTypeSchema.shape.type,
  NumericColumnTypeSchema.shape.type,
  MarkdownColumnTypeSchema.shape.type,
  IconColumnTypeSchema.shape.type,
  MenuButtonColumnTypeSchema.shape.type,
  DataExplorationColumnTypeSchema.shape.type,
]);

/** Inferred types for Table Columns */
export type TableColumnType = z.infer<typeof TableColumnTypeSchema>;

/** Union of Schema Types for Table Columns */
export const TableColumnTypeSchema = z.union([
  TextColumnTypeSchema,
  DateColumnTypeSchema,
  NumericColumnTypeSchema,
  MarkdownColumnTypeSchema,
  LinkColumnTypeSchema,
  IconColumnTypeSchema,
  MenuButtonColumnTypeSchema,
  DataExplorationColumnTypeSchema,
]);

/** Type for table columns */
export type TableColumn = z.infer<typeof TableColumnSchema>;

/** Type for the columns with type specified */
export type TableColumnWithType<C extends TableColumnType> = Omit<TableColumn, 'type'> & { type: C };

/** Schema for table columns */
export const TableColumnSchema = z
  .object({
    column: z.string(),
    label: z.string(),
    type: z.union([SimpleTableColumnTypeSchema, TableColumnTypeSchema]).default('text'),
  })
  .meta({ id: 'TableColumn' });

/** Page table component data */
export type PageTable = z.infer<typeof PageTableSchema>;

/** Schema for page table component */
export const PageTableSchema = ContentTemplateSchema.extend({
  component: z.literal('PageTable'),
  csvUrl: z.string().optional(),
  columns: TableColumnSchema.array().optional(),
  rows: z.array(TableRowSchema).optional(),
  variant: TableVariantSchema.optional(),
  enableSort: z.boolean().optional(),
  verticalDividers: z.boolean().optional(),
  enableSelection: z.boolean().optional(),
}).meta({ id: 'Table' });
