import { AnyContentTemplateDef } from '@hra-ui/cdk/content-template';
import { AccordionComponent } from '../accordion.component';
import { AccordionSchema } from './accordion.schema';

/** Accordion content template definition */
export const AccordionDef: AnyContentTemplateDef = {
  component: AccordionComponent,
  spec: AccordionSchema,
};
