import { EnvironmentProviders } from '@angular/core';

/** Site defaults for page metadata */
interface PageMetadataOptions {
    /** Site name appended to page titles, for example `Publications | Human Reference Atlas` */
    siteName: string;
    /** Title for pages without their own, such as the homepage. Should match index.html */
    defaultTitle: string;
    /** Description for pages without a subtitle. Should match index.html */
    defaultDescription: string;
    /** Whether canonical urls end with a slash, for hosts that redirect `/page` to `/page/` */
    trailingSlash?: boolean;
}

/**
 * Provides page titles, descriptions, canonical links, and Open Graph tags
 * from route titles and content page data.
 * Must be used alongside `provideRouter` and `provideAppConfiguration`.
 *
 * @param options Site defaults
 * @returns Environment providers
 */
declare function providePageMetadata(options: PageMetadataOptions): EnvironmentProviders;

export { providePageMetadata };
export type { PageMetadataOptions };
