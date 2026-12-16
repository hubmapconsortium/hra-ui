import { HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnalytics, withErrorHandler, withRouterEvents } from '@hra-ui/common/analytics';
import { provideAppConfiguration } from '@hra-ui/common/injectors';
import { provideRouterExt } from '@hra-ui/common/router-ext';
import { provideDesignSystem } from '@hra-ui/design-system';
import { providePageMetadata } from '@hra-ui/design-system/content-templates/page-metadata';
import { provideIcons } from '@hra-ui/design-system/icons';
import { provideScrolling } from '@hra-ui/design-system/scrolling';
import { withNgxsLoggerPlugin } from '@ngxs/logger-plugin';
import { provideStore } from '@ngxs/store';
import { provideMarkdown } from 'ngx-markdown';
import { withNgxsResetPlugin } from 'ngxs-reset-plugin';
import { environment } from '../environments/environment';
import { ConfigService } from './app-config.service';
import { appRoutes } from './app.routes';
import { LogsState } from './store/logs.state';
import { SheetState } from './store/sheet.state';
import { TreeState } from './store/tree.state';
import { UIState } from './store/ui.state';

export function initializeApp(configService: ConfigService): () => Promise<void> {
  return () =>
    Promise.all([configService.sheetConfiguration$.toPromise(), configService.config$.toPromise()]).then(
      () => undefined,
    );
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideAppConfiguration({
      name: 'asct+b-reporter',
      version: '4.0.0',
      url: 'https://apps.humanatlas.io/asctb-reporter/',
    }),
    provideAnalytics(withRouterEvents(), withErrorHandler()),
    ConfigService,
    provideAppInitializer(() => {
      const initializerFn = initializeApp(inject(ConfigService));
      return initializerFn();
    }),
    provideHttpClient(withInterceptorsFromDi()),
    provideDesignSystem(),
    provideIcons(),
    provideDesignSystem(),
    provideScrolling(),
    provideStore(
      [SheetState, TreeState, UIState, LogsState],
      withNgxsLoggerPlugin({ disabled: environment.production }),
      withNgxsResetPlugin(),
    ),
    provideMarkdown({ loader: HttpClient }),
    provideRouter(appRoutes),
    provideRouterExt(),
    providePageMetadata({
      siteName: 'Human Reference Atlas',
      defaultTitle: 'ASCT+B Reporter',
      defaultDescription: 'Explore relationships between anatomical structures, cell types, and biomarkers.',
    }),
  ],
};
