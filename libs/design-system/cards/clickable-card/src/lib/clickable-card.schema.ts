import { ContentTemplateSchema, ProjectedContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/** Clickable card appearances */
export type ClickableCardAppearance = z.infer<typeof ClickableCardAppearanceSchema>;

/** Schema for clickable card appearances */
export const ClickableCardAppearanceSchema = z
  .enum(['outlined', 'elevated', 'filled'])
  .meta({ id: 'ClickableCardAppearance' });

/** Clickable card title text styles */
export type ClickableCardLabelStyle = z.infer<typeof ClickableCardLabelStyleSchema>;

/** Schema for clickable card title text styles */
export const ClickableCardLabelStyleSchema = z
  .enum(['title-small', 'body-large-emphasized'])
  .meta({ id: 'ClickableCardLabelStyle' });

/** Clickable card trailing icon positions */
export type ClickableCardTrailingIconPosition = z.infer<typeof ClickableCardTrailingIconPositionSchema>;

/** Schema for clickable card trailing icon positions */
export const ClickableCardTrailingIconPositionSchema = z
  .enum(['corner', 'end'])
  .meta({ id: 'ClickableCardTrailingIconPosition' });

/** Content template clickable card data */
export type ClickableCard = z.infer<typeof ClickableCardSchema>;

/** Schema for content template clickable card data */
export const ClickableCardSchema = ContentTemplateSchema.extend({
  component: z.literal('ClickableCard'),
  appearance: ClickableCardAppearanceSchema.optional(),
  media: ProjectedContentTemplateSchema.optional(),
  eyebrow: z.string().optional(),
  label: z.string(),
  labelStyle: ClickableCardLabelStyleSchema.optional(),
  description: z.string().optional(),
  link: z.string(),
  external: z.boolean().optional(),
  trailingIcon: z.string().optional(),
  trailingIconPosition: ClickableCardTrailingIconPositionSchema.optional(),
  level: z.number().int().min(1).max(6).optional(),
  content: ProjectedContentTemplateSchema.optional(),
}).meta({ id: 'ClickableCard' });
