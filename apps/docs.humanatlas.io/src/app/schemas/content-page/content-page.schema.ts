import {
  AnyContentTemplateSchema,
  ClassesSchema,
  setContentTemplateSpecs,
  StylesSchema,
} from '@hra-ui/cdk/content-template';
import { ButtonSchema } from '@hra-ui/design-system/buttons/button';
import { TextHyperlinkSchema } from '@hra-ui/design-system/buttons/text-hyperlink';
import { ActionCardSchema } from '@hra-ui/design-system/cards/action-card';
import { ClickableCardSchema } from '@hra-ui/design-system/cards/clickable-card';
import { ProfileCardSchema } from '@hra-ui/design-system/cards/profile-card';
import { CodeBlockSchema } from '@hra-ui/design-system/code-block';
import { AccordionSchema } from '@hra-ui/design-system/content-templates/accordion';
import { ApiCommandSchema } from '@hra-ui/design-system/content-templates/api-command';
import { CalloutSchema } from '@hra-ui/design-system/content-templates/callout';
import { ContentPageDataSchema } from '@hra-ui/design-system/content-templates/content-page';
import { FlexContainerSchema } from '@hra-ui/design-system/content-templates/flex-container';
import { GridContainerSchema } from '@hra-ui/design-system/content-templates/grid-container';
import { ImageSchema } from '@hra-ui/design-system/content-templates/image';
import { MarkdownSchema } from '@hra-ui/design-system/content-templates/markdown';
import { PageSectionSchema } from '@hra-ui/design-system/content-templates/page-section';
import { VersionedDataTableSchema } from '@hra-ui/design-system/content-templates/versioned-data-table';
import { YouTubePlayerSchema } from '@hra-ui/design-system/content-templates/youtube-player';
import { DataViewerSchema } from '@hra-ui/design-system/data-viewer';
import { IconSchema } from '@hra-ui/design-system/icons';
import { PageTableSchema } from '@hra-ui/design-system/table';
import * as z from 'zod';

export {
  AccordionSchema,
  ActionCardSchema,
  AnyContentTemplateSchema,
  ApiCommandSchema,
  ButtonSchema,
  CalloutSchema,
  ClickableCardSchema,
  ClassesSchema,
  CodeBlockSchema,
  DataViewerSchema,
  FlexContainerSchema,
  GridContainerSchema,
  IconSchema,
  ImageSchema,
  MarkdownSchema,
  PageSectionSchema,
  PageTableSchema,
  ProfileCardSchema,
  StylesSchema,
  TextHyperlinkSchema,
  VersionedDataTableSchema,
  YouTubePlayerSchema,
};

export default z.lazy(() => {
  setContentTemplateSpecs([
    AccordionSchema,
    ActionCardSchema,
    ApiCommandSchema,
    ButtonSchema,
    CalloutSchema,
    ClickableCardSchema,
    CodeBlockSchema,
    DataViewerSchema,
    FlexContainerSchema,
    GridContainerSchema,
    IconSchema,
    ImageSchema,
    MarkdownSchema,
    PageSectionSchema,
    PageTableSchema,
    ProfileCardSchema,
    TextHyperlinkSchema,
    VersionedDataTableSchema,
    YouTubePlayerSchema,
  ]);

  return ContentPageDataSchema;
});
