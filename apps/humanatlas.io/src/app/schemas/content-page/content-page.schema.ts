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
import { AccordionSchema } from '@hra-ui/design-system/content-templates/accordion';
import { ApiCommandSchema } from '@hra-ui/design-system/content-templates/api-command';
import { CalloutSchema } from '@hra-ui/design-system/content-templates/callout';
import { ContentPageDataSchema } from '@hra-ui/design-system/content-templates/content-page';
import { FlexContainerSchema } from '@hra-ui/design-system/content-templates/flex-container';
import { ImageSchema } from '@hra-ui/design-system/content-templates/image';
import { MarkdownSchema } from '@hra-ui/design-system/content-templates/markdown';
import { PageSectionSchema } from '@hra-ui/design-system/content-templates/page-section';
import { VersionedDataTableSchema } from '@hra-ui/design-system/content-templates/versioned-data-table';
import { YouTubePlayerSchema } from '@hra-ui/design-system/content-templates/youtube-player';
import { DataViewerSchema } from '@hra-ui/design-system/data-viewer';
import { IconSchema } from '@hra-ui/design-system/icons';
import { PageTableSchema } from '@hra-ui/design-system/table';
import * as z from 'zod';
import { ReleaseNotesVersionSelectorSchema } from '../../components/release-notes-version-selector/release-notes-version-selector.schema';
import { SummaryStatisticsTableSchema } from '../../components/summary-statistics-table/summary-statistics-table.schema';
import { DataViewerWithQueryParamsSchema } from '../../components/data-viewer-with-query-params/data-viewer-with-query-params.schema';
import { GridContainerSchema } from '@hra-ui/design-system/content-templates/grid-container';

export {
  AccordionSchema,
  ActionCardSchema,
  AnyContentTemplateSchema,
  ApiCommandSchema,
  ButtonSchema,
  CalloutSchema,
  ClickableCardSchema,
  ClassesSchema,
  DataViewerSchema,
  DataViewerWithQueryParamsSchema,
  FlexContainerSchema,
  GridContainerSchema,
  IconSchema,
  ImageSchema,
  MarkdownSchema,
  PageSectionSchema,
  PageTableSchema,
  ProfileCardSchema,
  ReleaseNotesVersionSelectorSchema,
  StylesSchema,
  SummaryStatisticsTableSchema,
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
    DataViewerSchema,
    DataViewerWithQueryParamsSchema,
    FlexContainerSchema,
    GridContainerSchema,
    IconSchema,
    ImageSchema,
    MarkdownSchema,
    PageSectionSchema,
    PageTableSchema,
    ProfileCardSchema,
    ReleaseNotesVersionSelectorSchema,
    SummaryStatisticsTableSchema,
    TextHyperlinkSchema,
    VersionedDataTableSchema,
    YouTubePlayerSchema,
  ]);

  return ContentPageDataSchema;
});
