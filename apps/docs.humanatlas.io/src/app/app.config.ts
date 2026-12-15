import { HttpClient } from '@angular/common/http';
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideContentTemplateDefs } from '@hra-ui/cdk/content-template';
import { provideAnalytics, withErrorHandler, withRouterEvents } from '@hra-ui/common/analytics';
import { provideAppConfiguration } from '@hra-ui/common/injectors';
import { provideRouterExt } from '@hra-ui/common/router-ext';
import { provideDesignSystem } from '@hra-ui/design-system';
import { ButtonDef } from '@hra-ui/design-system/buttons/button';
import { TextHyperlinkDef } from '@hra-ui/design-system/buttons/text-hyperlink';
import { ActionCardDef } from '@hra-ui/design-system/cards/action-card';
import { ClickableCardDef } from '@hra-ui/design-system/cards/clickable-card';
import { ProfileCardDef } from '@hra-ui/design-system/cards/profile-card';
import { CodeBlockDef } from '@hra-ui/design-system/code-block';
import { AccordionDef } from '@hra-ui/design-system/content-templates/accordion';
import { ApiCommandDef } from '@hra-ui/design-system/content-templates/api-command';
import { CalloutDef } from '@hra-ui/design-system/content-templates/callout';
import { FlexContainerDef } from '@hra-ui/design-system/content-templates/flex-container';
import { GridContainerDef } from '@hra-ui/design-system/content-templates/grid-container';
import { ImageDef } from '@hra-ui/design-system/content-templates/image';
import { MarkdownDef } from '@hra-ui/design-system/content-templates/markdown';
import { providePageMetadata } from '@hra-ui/design-system/content-templates/page-metadata';
import { PageSectionDef } from '@hra-ui/design-system/content-templates/page-section';
import { VersionedDataTableDef } from '@hra-ui/design-system/content-templates/versioned-data-table';
import { YouTubePlayerDef } from '@hra-ui/design-system/content-templates/youtube-player';
import { DataViewerDef } from '@hra-ui/design-system/data-viewer';
import { IconDef } from '@hra-ui/design-system/icons';
import { PageTableDef } from '@hra-ui/design-system/table';
import { MARKED_OPTIONS, provideMarkdown } from 'ngx-markdown';
import { appRoutes } from './app.routes';

/** Application configuration */
export const appConfig: ApplicationConfig = {
  providers: [
    provideAppConfiguration({
      name: 'docs.humanatlas.io',
      version: '0.1.0',
      url: 'https://docs.humanatlas.io/',
    }),
    provideAnalytics(withRouterEvents(), withErrorHandler()),
    provideContentTemplateDefs([
      AccordionDef,
      ActionCardDef,
      ApiCommandDef,
      ButtonDef,
      CalloutDef,
      ClickableCardDef,
      DataViewerDef,
      FlexContainerDef,
      GridContainerDef,
      IconDef,
      ImageDef,
      MarkdownDef,
      PageSectionDef,
      PageTableDef,
      ProfileCardDef,
      TextHyperlinkDef,
      VersionedDataTableDef,
      YouTubePlayerDef,
      CodeBlockDef,
    ]),
    provideDesignSystem(),
    provideZonelessChangeDetection(),
    provideMarkdown({ loader: HttpClient, markedOptions: { provide: MARKED_OPTIONS, useValue: { gfm: true } } }),
    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'disabled', scrollPositionRestoration: 'disabled' }),
    ),
    provideRouterExt(),
    providePageMetadata({
      siteName: 'Human Reference Atlas',
      defaultTitle: 'Human Reference Atlas Documentation',
      defaultDescription:
        'Documentation and guides for the apps, data, APIs, and web components of the Human Reference Atlas (HRA), an open atlas of the healthy human body.',
    }),
  ],
};
