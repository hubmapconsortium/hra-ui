import { ContentTemplateDef } from '@hra-ui/cdk/content-template';
import { CalloutComponent } from '../callout.component';
import { CalloutSchema } from './callout.schema';

/** Content template definition for CalloutComponent */
export const CalloutDef: ContentTemplateDef<CalloutComponent> = {
  component: CalloutComponent,
  spec: CalloutSchema,
};
