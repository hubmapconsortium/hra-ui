import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideAnalytics, withErrorHandler, withRouterEvents } from '@hra-ui/common/analytics';
import { provideAppConfiguration } from '@hra-ui/common/injectors';
import { provideRouterExt } from '@hra-ui/common/router-ext';
import { provideDesignSystem } from '@hra-ui/design-system';
import { providePageMetadata } from '@hra-ui/design-system/content-templates/page-metadata';
import { appRoutes } from './app.routes';

/** Application configuration */
export const appConfig: ApplicationConfig = {
  providers: [
    provideAppConfiguration({
      name: 'apps.humanatlas.io',
      version: '1.0.0',
      url: 'https://apps.humanatlas.io/',
    }),
    provideAnalytics(withRouterEvents(), withErrorHandler()),
    provideDesignSystem(),
    provideZonelessChangeDetection(),
    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'disabled', scrollPositionRestoration: 'disabled' }),
    ),
    provideRouterExt(),
    providePageMetadata({
      siteName: 'Human Reference Atlas',
      defaultTitle: 'Human Reference Atlas Applications',
      defaultDescription:
        'Apps, APIs, and web components for exploring and building with Human Reference Atlas (HRA) data.',
      trailingSlash: true,
    }),
  ],
};
