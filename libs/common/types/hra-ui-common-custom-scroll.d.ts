import * as i0 from '@angular/core';

/**
 * Custom scroll service to handle scroll restoration on navigation events.
 *
 * Listens to navigation events directly instead of the router's `Scroll` events.
 * The router only emits those after `ApplicationRef.bootstrap`, which never runs
 * for apps started with `createCustomElement` (e.g. apps.humanatlas.io, dashboard).
 */
declare class CustomScrollService {
    /**
     * Injects the Angular Router.
     */
    private readonly router;
    /**
     * Injects the ViewportScroller.
     */
    private readonly viewportScroller;
    /** Document reference */
    private readonly document;
    /** Cancels the in-progress back/forward restore, if any */
    private restoreController?;
    /** Scroll position saved when leaving each navigation, keyed by navigation id */
    private readonly positions;
    /** Id of the most recently completed navigation */
    private lastId;
    /** What triggered the current navigation */
    private lastTrigger;
    /** Id of the navigation being restored by a back/forward navigation */
    private restoredId;
    /** Base route of the previously completed navigation */
    private previousBaseRoute?;
    /**
     * CustomScrollService constructor
     */
    constructor();
    /**
     * Tracks navigation state and schedules a scroll when a navigation completes.
     * @param event Router event
     */
    private handleRouterEvent;
    /**
     * Scrolls once the new page has rendered, using the same delay as the router.
     * - If the navigation is backward, it restores the previous scroll position.
     * - If the navigation is to an anchor, it scrolls to that anchor.
     * - If the navigation is forward (i.e., route change), it scrolls to the top.
     * @param url Url navigated to
     * @param position Scroll position to restore, if any
     */
    private scheduleScroll;
    /**
     * Restores a saved scroll position. Content that loads after render (web components,
     * images, data) can leave the page too short to reach it, so the restore is reapplied
     * as the page grows until it lands, times out, or the user scrolls.
     * @param position Scroll position to restore
     */
    private restorePosition;
    /**
     * Runs a callback after the next timeout or animation frame, whichever comes first.
     * @param callback Function to run
     */
    private afterRender;
    /**
     * Extracts the base route from a URL by removing any query parameters.
     * @param url The full URL to process
     * @returns The base route without query parameters
     */
    private getBaseRoute;
    static ɵfac: i0.ɵɵFactoryDeclaration<CustomScrollService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<CustomScrollService>;
}

export { CustomScrollService };
