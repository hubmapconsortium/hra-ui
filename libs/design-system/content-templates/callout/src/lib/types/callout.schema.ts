import { ContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/** Callout component data */
export type Callout = z.infer<typeof CalloutSchema>;

/** Schema for a callout */
export const CalloutSchema = ContentTemplateSchema.extend({
  component: z.literal('Callout'),
  icon: z.string().optional(),
  description: z.string().optional(),
  backgroundColor: z.string().optional(),
  textColor: z.string().optional(),
  iconColor: z.string().optional(),
  borderWidth: z.string().optional(),
}).meta({ id: 'Callout' });
