import * as i0 from '@angular/core';
import { InjectionToken, inject, DOCUMENT, Injectable, makeEnvironmentProviders } from '@angular/core';
import { TitleStrategy } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { injectAppConfiguration } from '@hra-ui/common/injectors';

/** Page metadata options token */
const PAGE_METADATA_OPTIONS = new InjectionToken('Page metadata options');
/**
 * Sets the title, description, canonical link, Open Graph tags, and robots
 * directive after each navigation. Titles come from the route's `title`, else
 * the resolved content page title. Descriptions come from the content page
 * subtitle. Set `robots` in route data to add a robots directive, for example
 * `noindex`; pages with `noindex` get no canonical link.
 */
class PageMetadataStrategy extends TitleStrategy {
    /** Document */
    document = inject(DOCUMENT);
    /** Title service */
    title = inject(Title);
    /** Meta service */
    meta = inject(Meta);
    /** Site url used for canonical links */
    siteUrl = injectAppConfiguration().url;
    /** Site defaults */
    options = inject(PAGE_METADATA_OPTIONS);
    /**
     * Updates the page metadata for the current route
     * @param snapshot Router state after navigation
     */
    updateTitle(snapshot) {
        const route = getDeepestChild(snapshot.root);
        const content = (route.data['data'] ?? {});
        const robots = route.data['robots'];
        const pageTitle = this.buildTitle(snapshot) ?? cleanText(content.title);
        const { siteName, defaultTitle, defaultDescription, trailingSlash } = this.options;
        const description = cleanText(content.subtitle) ?? defaultDescription;
        const url = this.siteUrl ? getCanonicalUrl(snapshot.url, this.siteUrl, trailingSlash) : undefined;
        const canonicalUrl = robots?.includes('noindex') ? undefined : url;
        this.title.setTitle(pageTitle ? `${pageTitle} | ${siteName}` : defaultTitle);
        this.setTag('name', 'description', description);
        this.setTag('name', 'robots', robots);
        this.setTag('property', 'og:title', pageTitle ?? defaultTitle);
        this.setTag('property', 'og:description', description);
        this.setTag('property', 'og:url', canonicalUrl);
        this.setCanonicalLink(canonicalUrl);
    }
    /**
     * Adds or updates a meta tag, or removes it when there's no content
     * @param attr Attribute that identifies the tag
     * @param key Value of that attribute
     * @param content Tag content
     */
    setTag(attr, key, content) {
        if (content) {
            this.meta.updateTag({ [attr]: key, content });
        }
        else {
            this.meta.removeTag(`${attr}="${key}"`);
        }
    }
    /**
     * Adds or updates the canonical link, or removes it when there's no url
     * @param href Canonical url
     */
    setCanonicalLink(href) {
        const { head } = this.document;
        let link = head.querySelector('link[rel="canonical"]');
        if (!href) {
            link?.remove();
            return;
        }
        if (!link) {
            link = this.document.createElement('link');
            link.setAttribute('rel', 'canonical');
            head.appendChild(link);
        }
        link.setAttribute('href', href);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: PageMetadataStrategy, deps: null, target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: PageMetadataStrategy });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: PageMetadataStrategy, decorators: [{
            type: Injectable
        }] });
/**
 * Finds the deepest activated route
 * @param route Root route
 * @returns The deepest child route
 */
function getDeepestChild(route) {
    while (route.firstChild) {
        route = route.firstChild;
    }
    return route;
}
/**
 * Strips HTML tags and markdown links, and collapses whitespace
 * @param text Text from content data
 * @returns Plain text, or undefined if empty
 */
function cleanText(text) {
    return (text
        ?.replace(/<[^>]*>/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\s+/g, ' ')
        .trim() || undefined);
}
/**
 * Builds a canonical url without the query or fragment
 * @param path Router url
 * @param siteUrl Site url, ending with a slash
 * @param trailingSlash Whether the url should end with a slash
 * @returns Canonical url, under the site url's path
 */
function getCanonicalUrl(path, siteUrl, trailingSlash = false) {
    const url = new URL(`.${path}`, siteUrl);
    url.search = '';
    url.hash = '';
    if (trailingSlash && !url.pathname.endsWith('/')) {
        url.pathname += '/';
    }
    return url.href;
}

/**
 * Provides page titles, descriptions, canonical links, and Open Graph tags
 * from route titles and content page data.
 * Must be used alongside `provideRouter` and `provideAppConfiguration`.
 *
 * @param options Site defaults
 * @returns Environment providers
 */
function providePageMetadata(options) {
    return makeEnvironmentProviders([
        { provide: PAGE_METADATA_OPTIONS, useValue: options },
        { provide: TitleStrategy, useClass: PageMetadataStrategy },
    ]);
}

/**
 * Generated bundle index. Do not edit.
 */

export { providePageMetadata };
//# sourceMappingURL=hra-ui-design-system-content-templates-page-metadata.mjs.map
