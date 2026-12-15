import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { TitleStrategy } from '@angular/router';
import { PAGE_METADATA_OPTIONS, PageMetadataOptions, PageMetadataStrategy } from './page-metadata-strategy';

/**
 * Provides page titles, descriptions, canonical links, and Open Graph tags
 * from route titles and content page data.
 * Must be used alongside `provideRouter` and `provideAppConfiguration`.
 *
 * @param options Site defaults
 * @returns Environment providers
 */
export function providePageMetadata(options: PageMetadataOptions): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: PAGE_METADATA_OPTIONS, useValue: options },
    { provide: TitleStrategy, useClass: PageMetadataStrategy },
  ]);
}
