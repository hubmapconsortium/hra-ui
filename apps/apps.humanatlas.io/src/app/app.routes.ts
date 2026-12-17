import { inject } from '@angular/core';
import { Route } from '@angular/router';
import { BreadcrumbItem } from '@hra-ui/design-system/buttons/breadcrumbs';
import { NotFoundPageComponent } from '@hra-ui/design-system/error-pages/not-found-page';
import { ServerErrorPageComponent } from '@hra-ui/design-system/error-pages/server-error-page';
import { ApiComponent } from './pages/api/api.component';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { CellPopulationPredictionsComponent } from './pages/us1/cell-population-predictions/cell-population-predictions.component';
import { CellPopulationPredictorComponent } from './pages/us1/cell-population-predictor/cell-population-predictor.component';
import { TissueOriginPredictionsComponent } from './pages/us2/tissue-origin-predictions/tissue-origin-predictions.component';
import { TissueOriginPredictorComponent } from './pages/us2/tissue-origin-predictor/tissue-origin-predictor.component';
import { WebComponentsComponent } from './pages/us6/web-components.component';
import { resolveInfo } from './resolvers/info.resolver';
import { createPredictionsResolver } from './resolvers/predictions.resolver';
import { serverIdResolver } from './resolvers/server-id/server-id-resolver.resolver';
import {
  CellPopulationPredictionData,
  HraPopPredictionsService,
  TissuePredictionData,
} from './services/hra-pop-predictions/hra-pop-predictions.service';
import { CellPopulationGraphComponent } from './pages/cell-population-graph/cell-population-graph.component';
import { HraPopVisualizerComponent } from './pages/hra-pop-visualizer/hra-pop-visualizer.component';
import { createExternalRedirectRoute } from './utils/external-redirect';

/** Application routes */
export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    component: LandingPageComponent,
    data: {
      crumbs: [{ name: 'Apps' }] satisfies BreadcrumbItem[],
      helpUrl: 'https://docs.humanatlas.io/apps',
    },
  },

  {
    path: 'api',
    title: 'API',
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: ApiComponent,
        data: {
          serverId: 'prod',
        },
      },
      {
        path: ':serverId',
        component: ApiComponent,
        resolve: {
          serverId: serverIdResolver,
        },
      },
    ],
    data: {
      crumbs: [{ name: 'Apps', route: '/' }, { name: 'API' }] satisfies BreadcrumbItem[],
      helpUrl: 'https://humanatlas.io/api',
    },
  },
  {
    path: 'cell-population-graphs',
    title: 'Cell Type Population Graphs',
    component: CellPopulationGraphComponent,
    data: {
      crumbs: [{ name: 'Apps', route: '/' }, { name: 'Cell Population Graphs' }] satisfies BreadcrumbItem[],
      helpUrl: 'https://humanatlas.io/cell-population-graphs',
    },
  },
  {
    path: 'hra-pop-visualizer',
    title: 'HRApop Visualizer',
    component: HraPopVisualizerComponent,
    data: {
      crumbs: [{ name: 'Apps', route: '/' }, { name: 'HRApop Visualizer' }] satisfies BreadcrumbItem[],
      helpUrl: 'https://humanatlas.io/hra-pop-visualizer',
    },
  },
  {
    path: 'us1',
    title: 'Cell Type Population Predictor',
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: CellPopulationPredictorComponent,
      },
      {
        path: 'result',
        title: 'Cell Type Population Predictions',
        component: CellPopulationPredictionsComponent,
        data: {
          robots: 'noindex',
        },
        resolve: {
          data: resolveInfo<CellPopulationPredictionData>,
          predictions: createPredictionsResolver('/us1', (data: CellPopulationPredictionData) =>
            inject(HraPopPredictionsService).getCellPopulationPredictions(data),
          ),
        },
      },
    ],
    data: {
      crumbs: [{ name: 'Apps', route: '/' }, { name: 'Cell Type Population Predictor' }] satisfies BreadcrumbItem[],
      helpUrl: 'https://humanatlas.io/user-story/1',
    },
  },
  {
    path: 'us2',
    title: 'Tissue Origin Predictor',
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: TissueOriginPredictorComponent,
      },
      {
        path: 'result',
        title: 'Tissue Origin Predictions',
        component: TissueOriginPredictionsComponent,
        data: {
          robots: 'noindex',
        },
        resolve: {
          data: resolveInfo<TissuePredictionData>,
          predictions: createPredictionsResolver('/us2', (data: TissuePredictionData) =>
            inject(HraPopPredictionsService).getTissuePredictions(data),
          ),
        },
      },
    ],
    data: {
      crumbs: [{ name: 'Apps', route: '/' }, { name: 'Tissue Origin Predictor' }] satisfies BreadcrumbItem[],
      helpUrl: 'https://humanatlas.io/user-story/2',
    },
  },
  {
    path: 'us6',
    title: 'Web Components',
    component: WebComponentsComponent,
    data: {
      crumbs: [{ name: 'Apps', route: '/' }, { name: 'Web Components' }] satisfies BreadcrumbItem[],
      helpUrl: 'https://humanatlas.io/user-story/6',
    },
  },

  // Redirects
  {
    path: 'apis',
    ...createExternalRedirectRoute('https://humanatlas.io/api'),
  },
  {
    path: 'asctb-reporter',
    ...createExternalRedirectRoute('https://apps.humanatlas.io/asctb-reporter'),
  },
  {
    path: 'cde',
    ...createExternalRedirectRoute('https://apps.humanatlas.io/cde'),
  },
  {
    path: 'dashboard',
    ...createExternalRedirectRoute('https://apps.humanatlas.io/dashboard'),
  },
  {
    path: 'eui',
    ...createExternalRedirectRoute('https://apps.humanatlas.io/eui'),
  },
  {
    path: 'ftu',
    ...createExternalRedirectRoute('https://apps.humanatlas.io/ftu-explorer'),
  },
  {
    path: 'ftu-explorer',
    ...createExternalRedirectRoute('https://apps.humanatlas.io/ftu-explorer'),
  },
  {
    path: 'kg',
    ...createExternalRedirectRoute('https://apps.humanatlas.io/kg-explorer'),
  },
  {
    path: 'organ-info',
    ...createExternalRedirectRoute('https://cdn.humanatlas.io/ui/ccf-organ-info/'),
  },
  {
    path: 'rui',
    ...createExternalRedirectRoute('https://apps.humanatlas.io/rui'),
  },
  {
    path: 'web-components',
    ...createExternalRedirectRoute('https://apps.humanatlas.io/us6'),
  },

  // Error pages
  {
    path: '500',
    title: 'Server Error',
    component: ServerErrorPageComponent,
    data: {
      robots: 'noindex',
    },
  },
  {
    path: '**',
    title: 'Page Not Found',
    component: NotFoundPageComponent,
    data: {
      robots: 'noindex',
    },
  },
];
