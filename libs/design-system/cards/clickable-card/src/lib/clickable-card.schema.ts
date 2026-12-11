import { ContentTemplateSchema, ProjectedContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/** Clickable card appearances */
export type ClickableCardAppearance = z.infer<typeof ClickableCardAppearanceSchema>;

/** Schema for clickable card appearances */
export const ClickableCardAppearanceSchema = z
  .enum(['outlined', 'elevated', 'filled'])
  .meta({ id: 'ClickableCardAppearance' });

/** Content template clickable card data */
export type ClickableCard = z.infer<typeof ClickableCardSchema>;

/** Schema for content template clickable card data */
export const ClickableCardSchema = ContentTemplateSchema.extend({
  component: z.literal('ClickableCard'),
  appearance: ClickableCardAppearanceSchema.optional(),
  media: ProjectedContentTemplateSchema.optional(),
  eyebrow: z.string().optional(),
  label: z.string(),
  description: z.string().optional(),
  tags: z.string().array().optional(),
  link: z.string(),
  external: z.boolean().optional(),
  level: z.number().int().min(1).max(6).optional(),
  content: ProjectedContentTemplateSchema.optional(),
}).meta({ id: 'ClickableCard' });
