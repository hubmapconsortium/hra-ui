import { ContentTemplateSchema, ProjectedContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/** Accordion panel type */
export type AccordionPanel = z.infer<typeof AccordionPanelSchema>;

/** Schema structure of a single accordion panel */
export const AccordionPanelSchema = z
  .object({
    title: z.string(),
    description: z.string().optional(),
    image: z.string().optional(),
    content: ProjectedContentTemplateSchema,
  })
  .meta({ id: 'AccordionPanel' });

/** Schema structure of an accordion */
export const AccordionSchema = ContentTemplateSchema.extend({
  component: z.literal('Accordion'),
  level: z.number().int().gte(1).lte(6).optional(),
  divider: z.boolean().optional(),
  panels: AccordionPanelSchema.array(),
}).meta({ id: 'Accordion' });
