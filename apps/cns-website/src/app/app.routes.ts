import { Route } from '@angular/router';
import { ContentPageDataSchema } from '@hra-ui/design-system/content-templates/content-page';
import { createJsonSpecResolver, createYamlSpecResolver } from '@hra-ui/design-system/content-templates/resolvers';
import { NotFoundPageComponent } from '@hra-ui/design-system/error-pages/not-found-page';
import { ServerErrorPageComponent } from '@hra-ui/design-system/error-pages/server-error-page';
import { ResearchCategoryView } from './pages/research-category-page/research-category-page.component';
import { createPersonResolver } from './resolvers/person.resolver';
import { createResearchItemsResolver } from './resolvers/research-items.resolver';
import { FeaturedDataSchema } from './schemas/featured.schema';
import { PeopleDataSchema } from './schemas/people.schema';
import { ResearchTypesDataSchema } from './schemas/research-type.schema';
import { ResearchDataSchema, ResearchItem } from './schemas/research.schema';
import { createTagsResolver } from './state/tags/tags.store';
import { createMountRedirectRoute } from './utils/mount-redirect';

/** Base URL for content and indexes */
const BASE_URL = 'https://cns.iu.edu/';

/** People index URL */
const PEOPLE_INDEX_URL = BASE_URL + 'assets/indexes/app-people.json';
/** Featured content index URL */
const FEATURED_INDEX_URL = BASE_URL + 'assets/indexes/app-featured.json';
/** News content index URL */
const NEWS_INDEX_URL = BASE_URL + 'assets/indexes/app-news.json';
/** Publications content index URL */
const PUBLICATIONS_INDEX_URL = BASE_URL + 'assets/indexes/app-publications.json';
/** Publication types content index URL */
const PUBLICATION_TYPES_INDEX_URL = BASE_URL + 'assets/indexes/app-publication-types.json';
/** Events content index URL */
const EVENT_INDEX_URL = BASE_URL + 'assets/indexes/app-events.json';
/** Event types content index URL */
const EVENT_TYPES_INDEX_URL = BASE_URL + 'assets/indexes/app-event-types.json';
/** Funding content index URL */
const FUNDING_INDEX_URL = BASE_URL + 'assets/indexes/app-funding.json';
/** Funding types content index URL */
const FUNDING_TYPES_INDEX_URL = BASE_URL + 'assets/indexes/app-funding-types.json';
/** Visualizations content index URL */
const VISUALIZATIONS_INDEX_URL = BASE_URL + 'assets/indexes/app-visualizations.json';
/** Research categories index URL */
const RESEARCH_CATEGORIES_INDEX_URL = BASE_URL + 'assets/indexes/app-category-tags.json';
/** Projects content index URL */
const PROJECTS_INDEX_URL = BASE_URL + 'assets/indexes/app-projects.json';
/** Base URL for person content */
const PERSON_BASE_URL = BASE_URL + 'content/people';

/** Helper function to load the content component */
const loadContentComponent = () =>
  import('./components/content-page/content-page.component').then((m) => m.ContentPageComponent);

/**
 * Helper function to create a research category page route
 *
 * @param path Route path
 * @param title Page title
 * @param view Display mode
 * @param urls Research index urls to load items from
 * @param filter Optional predicate selecting which items to display
 * @returns A route for the research category page
 */
function createResearchCategoryRoute(
  path: string,
  title: string,
  view: ResearchCategoryView,
  urls: string[],
  filter?: (item: ResearchItem) => boolean,
): Route {
  return {
    path,
    loadComponent: () =>
      import('./pages/research-category-page/research-category-page.component').then(
        (m) => m.ResearchCategoryPageComponent,
      ),
    data: { title, view },
    resolve: {
      items: createResearchItemsResolver(urls, filter),
      tags: createTagsResolver({
        categoriesUrl: RESEARCH_CATEGORIES_INDEX_URL,
        projectsUrl: PROJECTS_INDEX_URL,
      }),
    },
  };
}

/** Application routes */
export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/landing-page/landing-page.component').then((m) => m.LandingPageComponent),
    resolve: {
      featuredContent: createJsonSpecResolver(FEATURED_INDEX_URL, FeaturedDataSchema),
      tags: createTagsResolver({
        categoriesUrl: RESEARCH_CATEGORIES_INDEX_URL,
        projectsUrl: PROJECTS_INDEX_URL,
      }),
    },
  },

  // Content pages
  // Please try to keep sorted in alphabetical order
  {
    path: '2012-ucsdmap',
    loadComponent: loadContentComponent,
    resolve: {
      data: createYamlSpecResolver('assets/content/2012-ucsdmap/data.yaml', ContentPageDataSchema),
    },
  },
  {
    path: 'about',
    loadComponent: loadContentComponent,
    resolve: {
      data: createYamlSpecResolver('assets/content/about-page/data.yaml', ContentPageDataSchema),
    },
  },
  {
    path: 'amatria',
    loadComponent: loadContentComponent,
    resolve: {
      data: createYamlSpecResolver('assets/content/amatria/data.yaml', ContentPageDataSchema),
    },
  },
  {
    path: 'exhibit',
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: loadContentComponent,
        resolve: {
          data: createYamlSpecResolver('assets/content/exhibit/data.yaml', ContentPageDataSchema),
        },
      },
      {
        path: 'envisioning-intelligences',
        loadComponent: loadContentComponent,
        resolve: {
          data: createYamlSpecResolver('assets/content/envisioning-intelligences/data.yaml', ContentPageDataSchema),
        },
      },
    ],
  },
  {
    path: 'jobs',
    loadComponent: loadContentComponent,
    resolve: {
      data: createYamlSpecResolver('assets/content/jobs-page/data.yaml', ContentPageDataSchema),
    },
  },
  {
    path: 'people',
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./pages/current-team/current-team.component').then((m) => m.CurrentTeamComponent),
        resolve: {
          data: createJsonSpecResolver(PEOPLE_INDEX_URL, PeopleDataSchema),
        },
      },
      {
        path: ':slug',
        loadComponent: () =>
          import('./pages/people-profile/people-profile.component').then((m) => m.PeopleProfileComponent),
        resolve: {
          data: createPersonResolver(PERSON_BASE_URL),
        },
      },
    ],
  },
  {
    path: 'privacy-policy',
    loadComponent: loadContentComponent,
    resolve: {
      data: createYamlSpecResolver('assets/content/privacy-policy-page/data.yaml', ContentPageDataSchema),
    },
  },
  // Display only events organized by CNS on this page
  createResearchCategoryRoute('events', 'Events', 'list', [EVENT_INDEX_URL], (item) => item.organizedByCns),
  createResearchCategoryRoute('funding', 'Funding', 'list', [FUNDING_INDEX_URL]),
  createResearchCategoryRoute('news', 'News', 'gallery', [NEWS_INDEX_URL]),
  createResearchCategoryRoute(
    'presentations',
    'Presentations',
    'list',
    [EVENT_INDEX_URL],
    (item) => item.type === 'presentation',
  ),
  createResearchCategoryRoute('publications', 'Publications', 'list', [PUBLICATIONS_INDEX_URL]),
  createResearchCategoryRoute('tutorials', 'Tutorials', 'list', [EVENT_INDEX_URL], (item) => item.type === 'tutorial'),
  createResearchCategoryRoute('visualizations', 'Visualizations', 'gallery', [VISUALIZATIONS_INDEX_URL]),
  {
    path: 'research',
    loadComponent: () => import('./pages/research-page/research-page.component').then((m) => m.ResearchPageComponent),
    resolve: {
      news: createJsonSpecResolver(NEWS_INDEX_URL, ResearchDataSchema),
      publications: createJsonSpecResolver(PUBLICATIONS_INDEX_URL, ResearchDataSchema),
      events: createJsonSpecResolver(EVENT_INDEX_URL, ResearchDataSchema),
      funding: createJsonSpecResolver(FUNDING_INDEX_URL, ResearchDataSchema),
      visualizations: createJsonSpecResolver(VISUALIZATIONS_INDEX_URL, ResearchDataSchema),
      people: createJsonSpecResolver(PEOPLE_INDEX_URL, PeopleDataSchema),
      publicationTypes: createJsonSpecResolver(PUBLICATION_TYPES_INDEX_URL, ResearchTypesDataSchema),
      eventTypes: createJsonSpecResolver(EVENT_TYPES_INDEX_URL, ResearchTypesDataSchema),
      fundingTypes: createJsonSpecResolver(FUNDING_TYPES_INDEX_URL, ResearchTypesDataSchema),
      tags: createTagsResolver({
        categoriesUrl: RESEARCH_CATEGORIES_INDEX_URL,
        projectsUrl: PROJECTS_INDEX_URL,
      }),
    },
  },

  {
    path: 'teaching',
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: loadContentComponent,
        resolve: {
          data: createYamlSpecResolver('assets/content/teaching-page/data.yaml', ContentPageDataSchema),
        },
      },
      {
        path: 'information-visualization',
        loadComponent: loadContentComponent,
        resolve: {
          data: createYamlSpecResolver('assets/content/information-visualization/data.yaml', ContentPageDataSchema),
        },
      },
      {
        path: 'information-visualization/client-projects',
        loadComponent: loadContentComponent,
        resolve: {
          data: createYamlSpecResolver(
            'assets/content/information-visualization/client-projects/data.yaml',
            ContentPageDataSchema,
          ),
        },
      },
      {
        path: 'visual-analytics-certificate',
        loadComponent: loadContentComponent,
        resolve: {
          data: createYamlSpecResolver('assets/content/visual-analytics-certificate/data.yaml', ContentPageDataSchema),
        },
      },
    ],
  },
  {
    path: 'visitor-info',
    loadComponent: loadContentComponent,
    resolve: {
      data: createYamlSpecResolver('assets/content/visitor-info-page/data.yaml', ContentPageDataSchema),
    },
  },

  // Redirects
  {
    path: '2012-UCSDMap.html',
    redirectTo: '/2012-ucsdmap',
  },
  {
    path: 'all_news.html',
    redirectTo: '/research?category=news',
  },
  {
    path: 'amatria.html',
    redirectTo: '/amatria',
  },
  {
    path: 'collaborators.html',
    redirectTo: '/research?team=past&roles=collaborator',
  },
  {
    path: 'contact.html',
    redirectTo: '/contact',
  },
  {
    path: 'current_students.html',
    redirectTo: '/people?roles=phdStudent',
  },
  {
    path: 'current_team.html',
    redirectTo: '/people',
  },
  {
    path: 'funding.html',
    redirectTo: '/research?category=funding',
  },
  {
    path: 'history.html',
    redirectTo: '/about#our-history',
  },
  {
    path: 'home.html',
    redirectTo: '/',
  },
  {
    path: 'interactive_displays.html',
    redirectTo: '/research?category=display',
  },
  {
    path: 'jobs.html',
    redirectTo: '/jobs',
  },
  {
    path: 'latest_news.html',
    redirectTo: '/research?category=news',
  },
  {
    path: 'mission.html',
    redirectTo: '/about#our-mission',
  },
  {
    path: 'presentations.html',
    redirectTo: '/research?event=presentation',
  },
  {
    path: 'previous_collaborators.html',
    redirectTo: '/research?team=past&roles=collaborator',
  },
  {
    path: 'publications.html',
    redirectTo: '/research?category=publication',
  },
  {
    path: 'visitor_info',
    redirectTo: '/visitor-info',
  },
  {
    path: 'visitor_info.html',
    redirectTo: '/visitor-info',
  },
  {
    path: 'visualizations.html',
    redirectTo: '/research?category=visualization',
  },
  {
    path: 'workshops.html',
    redirectTo: '/research?event=workshop',
  },

  // Mount redirects
  createMountRedirectRoute('docs'),
  createMountRedirectRoute('images'),

  // Error pages
  {
    path: '500',
    component: ServerErrorPageComponent,
    data: {
      reportIssueLink: 'https://github.com/cns-iu/cns-website/issues/new',
    },
  },
  {
    path: '404',
    component: NotFoundPageComponent,
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/archive-redirect/archive-redirect.component').then((m) => m.ArchiveRedirectComponent),
  },
];
