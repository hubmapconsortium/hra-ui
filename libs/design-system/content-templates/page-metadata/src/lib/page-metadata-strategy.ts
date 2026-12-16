import { DOCUMENT, inject, Injectable, InjectionToken } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { injectAppConfiguration } from '@hra-ui/common/injectors';
import { ContentPageData } from '@hra-ui/design-system/content-templates/content-page';

/** Site defaults for page metadata */
export interface PageMetadataOptions {
  /** Site name appended to page titles, for example `Publications | Human Reference Atlas` */
  siteName: string;
  /** Title for pages without their own, such as the homepage. Should match index.html */
  defaultTitle: string;
  /** Description for pages without a subtitle. Should match index.html */
  defaultDescription: string;
  /** Whether canonical urls end with a slash, for hosts that redirect `/page` to `/page/` */
  trailingSlash?: boolean;
}

/** Page metadata options token */
export const PAGE_METADATA_OPTIONS = new InjectionToken<PageMetadataOptions>('Page metadata options');

/**
 * Sets the title, description, canonical link, Open Graph tags, and robots
 * directive after each navigation. Titles come from the route's `title`, else
 * the resolved content page title. Descriptions come from the content page
 * subtitle. Set `robots` in route data to add a robots directive, for example
 * `noindex`; pages with `noindex` get no canonical link.
 */
@Injectable()
export class PageMetadataStrategy extends TitleStrategy {
  /** Document */
  private readonly document = inject(DOCUMENT);
  /** Title service */
  private readonly title = inject(Title);
  /** Meta service */
  private readonly meta = inject(Meta);
  /** Site url used for canonical links */
  private readonly siteUrl = injectAppConfiguration().url;
  /** Site defaults */
  private readonly options = inject(PAGE_METADATA_OPTIONS);

  /**
   * Updates the page metadata for the current route
   * @param snapshot Router state after navigation
   */
  override updateTitle(snapshot: RouterStateSnapshot): void {
    const route = getDeepestChild(snapshot.root);
    const content = (route.data['data'] ?? {}) as Partial<ContentPageData>;
    const robots = route.data['robots'] as string | undefined;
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
  private setTag(attr: 'name' | 'property', key: string, content: string | undefined): void {
    if (content) {
      this.meta.updateTag({ [attr]: key, content });
    } else {
      this.meta.removeTag(`${attr}="${key}"`);
    }
  }

  /**
   * Adds or updates the canonical link, or removes it when there's no url
   * @param href Canonical url
   */
  private setCanonicalLink(href: string | undefined): void {
    const { head } = this.document;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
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
}

/**
 * Finds the deepest activated route
 * @param route Root route
 * @returns The deepest child route
 */
function getDeepestChild(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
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
function cleanText(text: string | undefined): string | undefined {
  return (
    text
      ?.replace(/<[^>]*>/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\s+/g, ' ')
      .trim() || undefined
  );
}

/**
 * Builds a canonical url without the query or fragment
 * @param path Router url
 * @param siteUrl Site url, ending with a slash
 * @param trailingSlash Whether the url should end with a slash
 * @returns Canonical url, under the site url's path
 */
function getCanonicalUrl(path: string, siteUrl: string, trailingSlash = false): string {
  const url = new URL(`.${path}`, siteUrl);
  url.search = '';
  url.hash = '';
  if (trailingSlash && !url.pathname.endsWith('/')) {
    url.pathname += '/';
  }
  return url.href;
}
