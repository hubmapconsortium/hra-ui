import { ContentTemplateDef } from '@hra-ui/cdk/content-template';
import { ContentButtonComponent } from './content-button.component';
import { ContentButtonSchema } from './content-button.schema';

/** Content template definition for content button */
export const ContentButtonDef: ContentTemplateDef<ContentButtonComponent> = {
  component: ContentButtonComponent,
  spec: ContentButtonSchema,
};
