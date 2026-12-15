import { AnyContentTemplateSchema, ContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/** Schema structure of a grid container */
export const GridContainerSchema = ContentTemplateSchema.extend({
  component: z.literal('GridContainer'),
  itemMinWidth: z.string().optional(),
  maxColumns: z.number().int().positive().optional(),
  gap: z.string().optional(),
  content: AnyContentTemplateSchema.array(),
}).meta({ id: 'GridContainer' });
