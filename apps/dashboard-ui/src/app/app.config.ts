import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideNothrowPlatformLocation } from '@hra-ui/cdk/platform-location';
import { provideRouterExt } from '@hra-ui/common/router-ext';
import {
  DashboardIndexComponent,
  DashboardLayoutComponent,
  GridContainerComponent,
  IframeContainerComponent,
  ImageContainerComponent,
  MetricsContainerComponent,
  VegaContainerComponent,
  provideDashboardComponents,
} from '@hra-ui/dashboard';
import { provideDesignSystem } from '@hra-ui/design-system';
import { providePageMetadata } from '@hra-ui/design-system/content-templates/page-metadata';
import { appRoutes } from './app.routes';
import { provideAnalytics, withRouterEvents, withErrorHandler } from '@hra-ui/common/analytics';
import { provideAppConfiguration } from '@hra-ui/common/injectors';

/** Application config */
export const appConfig: ApplicationConfig = {
  providers: [
    provideAppConfiguration({
      name: 'dashboard-ui',
      version: '1.0.0',
      url: 'https://apps.humanatlas.io/dashboard/',
    }),
    provideAnalytics(withRouterEvents(), withErrorHandler()),
    provideNothrowPlatformLocation(),
    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'disabled', scrollPositionRestoration: 'disabled' }),
    ),
    provideRouterExt(),
    providePageMetadata({
      siteName: 'Human Reference Atlas',
      defaultTitle: 'Human Reference Atlas Dashboard',
      defaultDescription:
        'Explore the size and coverage of Human Reference Atlas (HRA) data, HRA usage over time, publications linked to the HRA, and experimental data used to build it.',
    }),
    provideHttpClient(),
    provideAnimations(),
    provideDesignSystem(),
    provideDashboardComponents([
      DashboardIndexComponent,
      DashboardLayoutComponent,
      GridContainerComponent,
      ImageContainerComponent,
      MetricsContainerComponent,
      VegaContainerComponent,
      IframeContainerComponent,
    ]),
  ],
};
