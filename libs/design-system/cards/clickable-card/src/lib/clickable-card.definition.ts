import { ContentTemplateDef } from '@hra-ui/cdk/content-template';
import { ClickableCardComponent } from './clickable-card.component';
import { ClickableCardSchema } from './clickable-card.schema';

/** Content template definition for the clickable card */
export const ClickableCardDef: ContentTemplateDef<ClickableCardComponent> = {
  component: ClickableCardComponent,
  spec: ClickableCardSchema,
  projectedProperties: {
    '[hraClickableCardMedia]': 'media',
    '*': 'content',
  },
};
