import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, inject, provideEnvironmentInitializer } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withNavigationErrorHandler,
} from '@angular/router';
import { provideContentTemplateDefs } from '@hra-ui/cdk/content-template';
import { provideNothrowPlatformLocation } from '@hra-ui/cdk/platform-location';
import { provideAnalytics, withErrorHandler, withRouterEvents } from '@hra-ui/common/analytics';
import { provideCustomScrollOptions } from '@hra-ui/common/custom-scroll';
import { provideAppConfiguration } from '@hra-ui/common/injectors';
import { provideRouterExt } from '@hra-ui/common/router-ext';
import { provideDesignSystem } from '@hra-ui/design-system';
import { ButtonDef } from '@hra-ui/design-system/buttons/button';
import { TextHyperlinkDef } from '@hra-ui/design-system/buttons/text-hyperlink';
import { CopyEmailButtonDef } from '@hra-ui/design-system/content-templates/copy-email';
import { FlexContainerDef } from '@hra-ui/design-system/content-templates/flex-container';
import { GridContainerDef } from '@hra-ui/design-system/content-templates/grid-container';
import { ImageDef } from '@hra-ui/design-system/content-templates/image';
import { MarkdownDef } from '@hra-ui/design-system/content-templates/markdown';
import { PageSectionDef } from '@hra-ui/design-system/content-templates/page-section';
import { IconConfig, IconConfigRegistryService, IconDef, provideIcons } from '@hra-ui/design-system/icons';
import { provideTableOfContentsLayoutOptions } from '@hra-ui/design-system/layouts/table-of-contents';
import { provideTableOfContentsOptions } from '@hra-ui/design-system/navigation/table-of-contents';
import { PageTableDef } from '@hra-ui/design-system/table';
import { providePlainTooltipOptions } from '@hra-ui/design-system/tooltips/plain-tooltip';
import { provideMarkdown } from 'ngx-markdown';
import { ROUTES } from './app.routes';
import { StudiesGridDef } from './components/studies-grid/types/studies-grid.definition';
import { handleNavigationError } from './shared/utils/navigation-error-handler';

/**
 * CDE logo in theme colors, so it follows the light and dark themes wherever it appears,
 * such as the landing page hero and the Spatial Omics Gallery header.
 * Takes precedence over the fixed colors the design system gives every product logo.
 */
const CDE_LOGO_CONFIG: IconConfig = {
  color: 'var(--mat-sys-on-secondary)',
  backgroundColor: 'var(--mat-sys-secondary)',
};

/**
 * Set of config options available during the application bootstrap operation.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideAppConfiguration({
      name: 'cde-ui',
      version: '1.0.0',
      url: 'https://apps.humanatlas.io/cde/',
    }),
    provideAnalytics(withRouterEvents(), withErrorHandler()),
    provideContentTemplateDefs([
      ButtonDef,
      FlexContainerDef,
      GridContainerDef,
      IconDef,
      ImageDef,
      MarkdownDef,
      PageSectionDef,
      PageTableDef,
      TextHyperlinkDef,
      CopyEmailButtonDef,
      StudiesGridDef,
    ]),
    // Page changes jump to the top instead of animating with the design system's smooth scrolling.
    // hubmapconsortium/hra-ui#2361 tracks the fix for every HRA app.
    provideCustomScrollOptions({ instantNavigation: true }),
    provideDesignSystem(),
    provideEnvironmentInitializer(() => {
      inject(IconConfigRegistryService).setIconConfig('cde', 'product', CDE_LOGO_CONFIG);
    }),
    provideHttpClient(),
    provideIcons(),
    provideMarkdown(),
    provideNothrowPlatformLocation(),
    providePlainTooltipOptions({ hraStyles: false }),
    provideRouter(
      ROUTES,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'disabled', scrollPositionRestoration: 'disabled' }),
      withNavigationErrorHandler(handleNavigationError),
    ),
    provideRouterExt(),
    // The table of contents follows AtlasNG's: a Material navigation list, in a side column from AtlasNG's
    // medium breakpoint (960px)
    provideTableOfContentsLayoutOptions({ sideColumnQuery: '(min-width: 960px)' }),
    provideTableOfContentsOptions({ navList: true }),
  ],
};
