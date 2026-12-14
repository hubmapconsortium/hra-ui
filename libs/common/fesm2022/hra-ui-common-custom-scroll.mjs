import { ViewportScroller, DOCUMENT } from '@angular/common';
import * as i0 from '@angular/core';
import { inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, NavigationStart, NavigationEnd, NavigationSkipped, NavigationSkippedCode } from '@angular/router';

/** Jumps even when the page or a site embedding the app sets `scroll-behavior: smooth` */
const INSTANT_SCROLL = { behavior: 'instant' };
/** How long to keep retrying a back/forward restore while the page is still growing */
const RESTORE_TIMEOUT_MS = 3000;
/** User input that cancels a pending restore so it never fights the user */
const USER_SCROLL_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown'];
/**
 * Custom scroll service to handle scroll restoration on navigation events.
 *
 * Listens to navigation events directly instead of the router's `Scroll` events.
 * The router only emits those after `ApplicationRef.bootstrap`, which never runs
 * for apps started with `createCustomElement` (e.g. apps.humanatlas.io, dashboard).
 */
class CustomScrollService {
    /**
     * Injects the Angular Router.
     */
    router = inject(Router);
    /**
     * Injects the ViewportScroller.
     */
    viewportScroller = inject(ViewportScroller);
    /** Document reference */
    document = inject(DOCUMENT);
    /** Cancels the in-progress back/forward restore, if any */
    restoreController;
    /** Scroll position saved when leaving each navigation, keyed by navigation id */
    positions = new Map();
    /** Id of the most recently completed navigation */
    lastId = 0;
    /** What triggered the current navigation */
    lastTrigger;
    /** Id of the navigation being restored by a back/forward navigation */
    restoredId = 0;
    /** Base route of the previously completed navigation */
    previousBaseRoute;
    /**
     * CustomScrollService constructor
     */
    constructor() {
        this.viewportScroller.setHistoryScrollRestoration('manual');
        this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => this.handleRouterEvent(event));
    }
    /**
     * Tracks navigation state and schedules a scroll when a navigation completes.
     * @param event Router event
     */
    handleRouterEvent(event) {
        if (event instanceof NavigationStart) {
            this.restoreController?.abort();
            this.positions.set(this.lastId, this.viewportScroller.getScrollPosition());
            this.lastTrigger = event.navigationTrigger;
            this.restoredId = event.restoredState?.navigationId ?? 0;
        }
        else if (event instanceof NavigationEnd) {
            this.lastId = event.id;
            const position = this.lastTrigger === 'popstate' ? this.positions.get(this.restoredId) : undefined;
            this.scheduleScroll(event.urlAfterRedirects, position);
        }
        else if (event instanceof NavigationSkipped && event.code === NavigationSkippedCode.IgnoredSameUrlNavigation) {
            this.lastTrigger = undefined;
            this.restoredId = 0;
            this.scheduleScroll(event.url);
        }
    }
    /**
     * Scrolls once the new page has rendered, using the same delay as the router.
     * - If the navigation is backward, it restores the previous scroll position.
     * - If the navigation is to an anchor, it scrolls to that anchor.
     * - If the navigation is forward (i.e., route change), it scrolls to the top.
     * @param url Url navigated to
     * @param position Scroll position to restore, if any
     */
    scheduleScroll(url, position) {
        const anchor = this.router.parseUrl(url).fragment;
        const baseRoute = this.getBaseRoute(url);
        const previousBaseRoute = this.previousBaseRoute;
        this.previousBaseRoute = baseRoute;
        this.afterRender(() => {
            if (position) {
                this.restorePosition(position);
            }
            else if (anchor) {
                this.viewportScroller.scrollToAnchor(anchor);
            }
            else if (previousBaseRoute !== undefined && previousBaseRoute !== baseRoute) {
                this.viewportScroller.scrollToPosition([0, 0], INSTANT_SCROLL);
            }
        });
    }
    /**
     * Restores a saved scroll position. Content that loads after render (web components,
     * images, data) can leave the page too short to reach it, so the restore is reapplied
     * as the page grows until it lands, times out, or the user scrolls.
     * @param position Scroll position to restore
     */
    restorePosition(position) {
        const restore = () => {
            this.viewportScroller.scrollToPosition(position, INSTANT_SCROLL);
            return Math.abs(this.viewportScroller.getScrollPosition()[1] - position[1]) < 1;
        };
        const window = this.document.defaultView;
        if (restore() || !window || typeof ResizeObserver === 'undefined') {
            return;
        }
        const controller = new AbortController();
        const { signal } = controller;
        const observer = new ResizeObserver(() => {
            if (restore()) {
                controller.abort();
            }
        });
        const timeout = setTimeout(() => controller.abort(), RESTORE_TIMEOUT_MS);
        signal.addEventListener('abort', () => {
            observer.disconnect();
            clearTimeout(timeout);
        });
        for (const type of USER_SCROLL_EVENTS) {
            window.addEventListener(type, () => controller.abort(), { passive: true, signal });
        }
        observer.observe(this.document.documentElement);
        this.restoreController = controller;
    }
    /**
     * Runs a callback after the next timeout or animation frame, whichever comes first.
     * @param callback Function to run
     */
    afterRender(callback) {
        let done = false;
        const run = () => {
            if (!done) {
                done = true;
                callback();
            }
        };
        setTimeout(run);
        if (typeof requestAnimationFrame !== 'undefined') {
            requestAnimationFrame(run);
        }
    }
    /**
     * Extracts the base route from a URL by removing any query parameters.
     * @param url The full URL to process
     * @returns The base route without query parameters
     */
    getBaseRoute(url) {
        return url.split('?')[0];
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CustomScrollService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CustomScrollService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CustomScrollService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }], ctorParameters: () => [] });

/**
 * Generated bundle index. Do not edit.
 */

export { CustomScrollService };
//# sourceMappingURL=hra-ui-common-custom-scroll.mjs.map
