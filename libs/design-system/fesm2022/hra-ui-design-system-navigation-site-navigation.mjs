import { ScrollingModule } from '@angular/cdk/scrolling';
import * as i0 from '@angular/core';
import { input, ChangeDetectionStrategy, Component, output, signal, effect } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import * as i1$1 from '@angular/material/expansion';
import { MatExpansionModule } from '@angular/material/expansion';
import * as i1 from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon';
import * as i1$2 from '@angular/material/list';
import { MatListItem, MatListItemTitle, MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';
import { HraCommonModule } from '@hra-ui/common';
import { injectAppUrlResolver, isAbsolute } from '@hra-ui/common/url';
import { LinkDirective, LinkActiveDirective, injectRouter } from '@hra-ui/common/router-ext';
import { ButtonsModule } from '@hra-ui/design-system/buttons';
import { NgScrollbar } from 'ngx-scrollbar';
import { injectNavigationEnd } from 'ngxtension/navigation-end';
import { CommonModule } from '@angular/common';
import * as i2 from '@hra-ui/common/analytics';

/** Options for active link matching */
const ACTIVE_MATCH_OPTIONS = {
    paths: 'exact',
    matrixParams: 'ignored',
    queryParams: 'ignored',
    fragment: 'ignored',
};

/** Navigation Item Component */
class NavigationItemComponent {
    /** Navigation Item Data */
    navigationItem = input.required(...(ngDevMode ? [{ debugName: "navigationItem" }] : /* istanbul ignore next */ []));
    /** Link matching options */
    matchOptions = ACTIVE_MATCH_OPTIONS;
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: NavigationItemComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: NavigationItemComponent, isStandalone: true, selector: "hra-navigation-item", inputs: { navigationItem: { classPropertyName: "navigationItem", publicName: "navigationItem", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: "<a\n  hraFeature=\"navigation-item\"\n  mat-list-item\n  hraLinkActive=\"active\"\n  [hraClickEvent]=\"{ label: navigationItem().label }\"\n  [hraLink]=\"navigationItem().url\"\n  [hraLinkActiveOptions]=\"matchOptions\"\n  [activated]=\"linkActive.isActive()\"\n  #linkActive=\"hraLinkActive\"\n>\n  <div class=\"nav-content\">\n    @if (navigationItem().icon; as icon) {\n      <mat-icon matListItemIcon [fontIcon]=\"icon\" />\n    }\n\n    <span matListItemTitle>\n      {{ navigationItem().label }}\n    </span>\n  </div>\n</a>\n", styles: [":host{display:block}:host a{border-radius:var(--mat-sys-corner-full);cursor:pointer;height:unset!important;margin:var(--hra-navigation-item-margin, .25rem 0);padding:var(--hra-navigation-item-padding, .5rem 1rem)!important;width:unset}:host a:focus-visible{outline:2px solid var(--mat-sys-on-surface);outline-offset:-2px}:host a .nav-content{align-items:center;display:flex;gap:.75rem}:host a mat-icon{color:var(--mat-sys-on-surface-variant);margin:0}:host a span{font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking);font-weight:var(--hra-navigation-item-font-weight, 600);line-height:var(--mat-sys-body-medium-line-height)!important;white-space:normal;text-wrap:balance}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "component", type: MatListItem, selector: "mat-list-item, a[mat-list-item], button[mat-list-item]", inputs: ["activated"], exportAs: ["matListItem"] }, { kind: "ngmodule", type: MatIconModule }, { kind: "component", type: i1.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "directive", type: MatListItemTitle, selector: "[matListItemTitle]" }, { kind: "ngmodule", type: HraCommonModule }, { kind: "directive", type: i2.ClickEventDirective, selector: "[hraClickEvent]", inputs: ["hraClickEvent", "hraClickEventTriggerOn", "hraClickEventDisabled"], exportAs: ["hraClickEvent"] }, { kind: "directive", type: i2.FeatureDirective, selector: "[hraFeature]", inputs: ["hraFeature"] }, { kind: "directive", type: LinkDirective, selector: "a[hraLink], area[hraLink]", inputs: ["hraLink", "hraLinkExternal", "hraLinkDownload"] }, { kind: "directive", type: LinkActiveDirective, selector: "[hraLinkActive]", inputs: ["hraLinkActive", "hraLinkActiveOptions"], outputs: ["isActiveChange"], exportAs: ["hraLinkActive"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: NavigationItemComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-navigation-item', imports: [
                        CommonModule,
                        MatListItem,
                        MatIconModule,
                        MatListItemTitle,
                        HraCommonModule,
                        LinkDirective,
                        LinkActiveDirective,
                    ], changeDetection: ChangeDetectionStrategy.OnPush, template: "<a\n  hraFeature=\"navigation-item\"\n  mat-list-item\n  hraLinkActive=\"active\"\n  [hraClickEvent]=\"{ label: navigationItem().label }\"\n  [hraLink]=\"navigationItem().url\"\n  [hraLinkActiveOptions]=\"matchOptions\"\n  [activated]=\"linkActive.isActive()\"\n  #linkActive=\"hraLinkActive\"\n>\n  <div class=\"nav-content\">\n    @if (navigationItem().icon; as icon) {\n      <mat-icon matListItemIcon [fontIcon]=\"icon\" />\n    }\n\n    <span matListItemTitle>\n      {{ navigationItem().label }}\n    </span>\n  </div>\n</a>\n", styles: [":host{display:block}:host a{border-radius:var(--mat-sys-corner-full);cursor:pointer;height:unset!important;margin:var(--hra-navigation-item-margin, .25rem 0);padding:var(--hra-navigation-item-padding, .5rem 1rem)!important;width:unset}:host a:focus-visible{outline:2px solid var(--mat-sys-on-surface);outline-offset:-2px}:host a .nav-content{align-items:center;display:flex;gap:.75rem}:host a mat-icon{color:var(--mat-sys-on-surface-variant);margin:0}:host a span{font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking);font-weight:var(--hra-navigation-item-font-weight, 600);line-height:var(--mat-sys-body-medium-line-height)!important;white-space:normal;text-wrap:balance}\n"] }]
        }], propDecorators: { navigationItem: [{ type: i0.Input, args: [{ isSignal: true, alias: "navigationItem", required: true }] }] } });

/** Navigation Category Component */
class NavigationCategoryComponent {
    /** Navigation category data */
    navigationCategory = input.required(...(ngDevMode ? [{ debugName: "navigationCategory" }] : /* istanbul ignore next */ []));
    /** Navigation category expanded state */
    expanded = input(false, ...(ngDevMode ? [{ debugName: "expanded" }] : /* istanbul ignore next */ []));
    /** Navigation category expanded state change event */
    expandedChange = output();
    /** Handle expansion state change */
    onExpandedChange(expanded) {
        this.expandedChange.emit(expanded);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: NavigationCategoryComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: NavigationCategoryComponent, isStandalone: true, selector: "hra-navigation-category", inputs: { navigationCategory: { classPropertyName: "navigationCategory", publicName: "navigationCategory", isSignal: true, isRequired: true, transformFunction: null }, expanded: { classPropertyName: "expanded", publicName: "expanded", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { expandedChange: "expandedChange" }, ngImport: i0, template: "<mat-expansion-panel\n  hraFeature=\"navigation-category-expansion\"\n  class=\"category\"\n  [hraClickEvent]=\"{\n    label: navigationCategory().label,\n    action: expanded() ? 'collapse' : 'expand',\n  }\"\n  [expanded]=\"expanded()\"\n  (expandedChange)=\"expandedChange.emit($event)\"\n>\n  <mat-expansion-panel-header class=\"header\">\n    <mat-icon [fontIcon]=\"navigationCategory().icon\" />\n    <div>{{ navigationCategory().label }}</div>\n  </mat-expansion-panel-header>\n\n  <div class=\"children\" matExpansionPanelContent>\n    @for (navigationItem of navigationCategory().children; track navigationItem) {\n      <hra-navigation-item [navigationItem]=\"navigationItem\" />\n    }\n  </div>\n</mat-expansion-panel>\n", styles: [":host{display:block;--hra-navigation-item-font-weight: 500;--hra-navigation-item-margin: 0 0 0 2.25rem;--hra-navigation-item-padding: .375rem 1rem}:host ::ng-deep .mat-expansion-panel-body{padding:0}:host{--mat-list-list-item-label-text-color: var(--mat-sys-on-surface-variant);--mat-expansion-container-shape: var(--mat-sys-corner-none);--mat-expansion-container-background-color: transparent;--mat-expansion-header-collapsed-state-height: 1.5rem;--mat-expansion-header-expanded-state-height: 1.5rem;--mat-expansion-header-focus-state-layer-color: transparent;--mat-expansion-header-text-font: var(--mat-sys-body-medium-font);--mat-expansion-header-text-size: var(--mat-sys-body-medium-size);--mat-expansion-header-text-weight: 600;--mat-expansion-header-text-line-height: var(--mat-sys-body-medium-line-height);--mat-expansion-header-text-tracking: var(--mat-sys-body-medium-tracking)}:host .category{box-shadow:none;margin:.25rem 0}:host .category .header{border-radius:var(--mat-sys-corner-full);padding:.5rem 1rem;text-wrap:balance}:host .category .header:focus-visible{outline:2px solid var(--mat-sys-on-surface);outline-offset:-2px}:host .category .header ::ng-deep .mat-content{align-items:center;gap:.75rem}:host .category .header mat-icon{color:var(--mat-sys-on-surface-variant)}:host .children{display:flex;flex-direction:column;gap:.125rem;padding-top:.125rem}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: MatExpansionModule }, { kind: "component", type: i1$1.MatExpansionPanel, selector: "mat-expansion-panel", inputs: ["hideToggle", "togglePosition"], outputs: ["afterExpand", "afterCollapse"], exportAs: ["matExpansionPanel"] }, { kind: "component", type: i1$1.MatExpansionPanelHeader, selector: "mat-expansion-panel-header", inputs: ["expandedHeight", "collapsedHeight", "tabIndex"] }, { kind: "ngmodule", type: MatIconModule }, { kind: "component", type: i1.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "component", type: NavigationItemComponent, selector: "hra-navigation-item", inputs: ["navigationItem"] }, { kind: "ngmodule", type: HraCommonModule }, { kind: "directive", type: i2.ClickEventDirective, selector: "[hraClickEvent]", inputs: ["hraClickEvent", "hraClickEventTriggerOn", "hraClickEventDisabled"], exportAs: ["hraClickEvent"] }, { kind: "directive", type: i2.FeatureDirective, selector: "[hraFeature]", inputs: ["hraFeature"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: NavigationCategoryComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-navigation-category', imports: [CommonModule, MatExpansionModule, MatIconModule, NavigationItemComponent, HraCommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<mat-expansion-panel\n  hraFeature=\"navigation-category-expansion\"\n  class=\"category\"\n  [hraClickEvent]=\"{\n    label: navigationCategory().label,\n    action: expanded() ? 'collapse' : 'expand',\n  }\"\n  [expanded]=\"expanded()\"\n  (expandedChange)=\"expandedChange.emit($event)\"\n>\n  <mat-expansion-panel-header class=\"header\">\n    <mat-icon [fontIcon]=\"navigationCategory().icon\" />\n    <div>{{ navigationCategory().label }}</div>\n  </mat-expansion-panel-header>\n\n  <div class=\"children\" matExpansionPanelContent>\n    @for (navigationItem of navigationCategory().children; track navigationItem) {\n      <hra-navigation-item [navigationItem]=\"navigationItem\" />\n    }\n  </div>\n</mat-expansion-panel>\n", styles: [":host{display:block;--hra-navigation-item-font-weight: 500;--hra-navigation-item-margin: 0 0 0 2.25rem;--hra-navigation-item-padding: .375rem 1rem}:host ::ng-deep .mat-expansion-panel-body{padding:0}:host{--mat-list-list-item-label-text-color: var(--mat-sys-on-surface-variant);--mat-expansion-container-shape: var(--mat-sys-corner-none);--mat-expansion-container-background-color: transparent;--mat-expansion-header-collapsed-state-height: 1.5rem;--mat-expansion-header-expanded-state-height: 1.5rem;--mat-expansion-header-focus-state-layer-color: transparent;--mat-expansion-header-text-font: var(--mat-sys-body-medium-font);--mat-expansion-header-text-size: var(--mat-sys-body-medium-size);--mat-expansion-header-text-weight: 600;--mat-expansion-header-text-line-height: var(--mat-sys-body-medium-line-height);--mat-expansion-header-text-tracking: var(--mat-sys-body-medium-tracking)}:host .category{box-shadow:none;margin:.25rem 0}:host .category .header{border-radius:var(--mat-sys-corner-full);padding:.5rem 1rem;text-wrap:balance}:host .category .header:focus-visible{outline:2px solid var(--mat-sys-on-surface);outline-offset:-2px}:host .category .header ::ng-deep .mat-content{align-items:center;gap:.75rem}:host .category .header mat-icon{color:var(--mat-sys-on-surface-variant)}:host .children{display:flex;flex-direction:column;gap:.125rem;padding-top:.125rem}\n"] }]
        }], propDecorators: { navigationCategory: [{ type: i0.Input, args: [{ isSignal: true, alias: "navigationCategory", required: true }] }], expanded: [{ type: i0.Input, args: [{ isSignal: true, alias: "expanded", required: false }] }], expandedChange: [{ type: i0.Output, args: ["expandedChange"] }] } });

var $schema = "../types/docs-navigation.schema.json";
var menuItems = [
	{
		type: "category",
		label: "Getting Started",
		icon: "info",
		children: [
			{
				type: "item",
				label: "Introduction to the Human Reference Atlas",
				url: "https://humanatlas.io/overview-training-outreach#introduction"
			},
			{
				type: "item",
				label: "About the Human Reference Atlas",
				url: "https://humanatlas.io/about"
			}
		]
	},
	{
		type: "category",
		label: "Apps",
		icon: "apps",
		children: [
			{
				type: "item",
				label: "Apps Overview",
				url: "https://docs.humanatlas.io/apps"
			},
			{
				type: "item",
				label: "API",
				url: "https://humanatlas.io/api"
			},
			{
				type: "item",
				label: "ASCT+B Reporter",
				url: "https://humanatlas.io/asctb-reporter"
			},
			{
				type: "item",
				label: "Cell Distance Explorer",
				url: "https://humanatlas.io/user-story/5"
			},
			{
				type: "item",
				label: "Cell Type Population Graphs",
				url: "https://humanatlas.io/cell-population-graphs"
			},
			{
				type: "item",
				label: "Cell Type Population Predictor",
				url: "https://humanatlas.io/user-story/1"
			},
			{
				type: "item",
				label: "Dashboard",
				url: "https://humanatlas.io/user-story/7"
			},
			{
				type: "item",
				label: "Exploration User Interface",
				url: "https://humanatlas.io/exploration-user-interface"
			},
			{
				type: "item",
				label: "Functional Tissue Unit Explorer",
				url: "https://humanatlas.io/user-story/4"
			},
			{
				type: "item",
				label: "HRA Organ Gallery",
				url: "https://humanatlas.io/hra-organ-gallery"
			},
			{
				type: "item",
				label: "Knowledge Graph Explorer",
				url: "https://docs.humanatlas.io/apps/kg"
			},
			{
				type: "item",
				label: "Registration User Interface",
				url: "https://humanatlas.io/registration-user-interface"
			},
			{
				type: "item",
				label: "Tissue Origin Predictor",
				url: "https://humanatlas.io/user-story/2"
			},
			{
				type: "item",
				label: "Web Components",
				url: "https://humanatlas.io/user-story/6"
			}
		]
	},
	{
		type: "category",
		label: "Data",
		icon: "database",
		children: [
			{
				type: "item",
				label: "Data Overview",
				url: "https://humanatlas.io/overview-data"
			},
			{
				type: "item",
				label: "3D Reference Objects",
				url: "https://humanatlas.io/3d-reference-library"
			},
			{
				type: "item",
				label: "ASCT+B Tables",
				url: "https://humanatlas.io/asctb-tables"
			},
			{
				type: "item",
				label: "Cell Type Annotation Crosswalks",
				url: "https://humanatlas.io/cell-type-annotations"
			},
			{
				type: "item",
				label: "Functional Tissue Unit Illustrations",
				url: "https://humanatlas.io/2d-ftu-illustrations"
			},
			{
				type: "item",
				label: "Human Reference Atlas Cell Type Populations",
				url: "https://docs.humanatlas.io/data/hrapop"
			},
			{
				type: "item",
				label: "Human Reference Atlas Literature",
				url: "https://docs.humanatlas.io/data/hralit"
			},
			{
				type: "item",
				label: "Millitomes",
				url: "https://humanatlas.io/millitome"
			},
			{
				type: "item",
				label: "Organ Mapping Antibody Panels",
				url: "https://humanatlas.io/omap"
			},
			{
				type: "item",
				label: "Vasculature Common Coordinate Framework",
				url: "https://humanatlas.io/vccf"
			}
		]
	},
	{
		type: "category",
		label: "Development",
		icon: "code",
		children: [
			{
				type: "item",
				label: "Development Overview",
				url: "https://docs.humanatlas.io/dev"
			},
			{
				type: "item",
				label: "API Reference",
				url: "https://docs.humanatlas.io/dev/api"
			},
			{
				type: "item",
				label: "Change Log",
				url: "https://docs.humanatlas.io/dev/changelog"
			},
			{
				type: "item",
				label: "Design System",
				url: "https://docs.humanatlas.io/dev/design-system"
			},
			{
				type: "item",
				label: "Digital Objects",
				url: "https://docs.humanatlas.io/dev/digital-objects"
			},
			{
				type: "item",
				label: "Embedding Web Components",
				url: "https://docs.humanatlas.io/dev/web-components"
			},
			{
				type: "item",
				label: "FAQs",
				url: "https://docs.humanatlas.io/dev/faq"
			},
			{
				type: "item",
				label: "Knowledge Graph for Developers",
				url: "https://docs.humanatlas.io/dev/kg"
			},
			{
				type: "item",
				label: "Support",
				url: "https://docs.humanatlas.io/dev/support"
			},
			{
				type: "item",
				label: "Tutorials",
				url: "https://docs.humanatlas.io/dev/tutorials"
			}
		]
	},
	{
		type: "item",
		label: "Release Notes",
		icon: "news",
		url: "https://humanatlas.io/release-notes"
	},
	{
		type: "item",
		label: "Standard Operating Procedures",
		icon: "checklist",
		url: "https://humanatlas.io/standard-operating-procedures"
	},
	{
		type: "item",
		label: "Visual Assets",
		icon: "image",
		url: "https://docs.humanatlas.io/visual-assets"
	}
];
var docsNavigation = {
	$schema: $schema,
	menuItems: menuItems
};

/** Docs Navigation Menu */
const DOCS_NAVIGATION_MENU = menuItems;

/** Site Navigation Component for HRA Docs */
class SiteNavigationComponent {
    /** Navigation Menu Items */
    navigationMenu = input(DOCS_NAVIGATION_MENU, ...(ngDevMode ? [{ debugName: "navigationMenu" }] : /* istanbul ignore next */ []));
    /** State for expanded navigation category */
    expandedCategory = signal('', ...(ngDevMode ? [{ debugName: "expandedCategory" }] : /* istanbul ignore next */ []));
    /** Angular Router (optional for navigation event monitoring) */
    router = injectRouter({ optional: true });
    /** URL resolver */
    urlResolver = injectAppUrlResolver();
    /** Constructor */
    constructor() {
        effect(() => this.updateExpandedCategory());
        const end$ = injectNavigationEnd().pipe(takeUntilDestroyed());
        end$.subscribe(() => this.updateExpandedCategory());
    }
    /** Event handler to change the expanded navigation category */
    changeExpandedCategory(isExpanded, category) {
        if (isExpanded) {
            this.expandedCategory.set(category);
        }
    }
    /** Updates the currently expanded category */
    updateExpandedCategory() {
        const menu = this.navigationMenu();
        const category = this.findExpandedCategory(menu);
        this.expandedCategory.set(category);
    }
    /** Finds the expanded category
     * @param menu Docs Menu Items
     */
    findExpandedCategory(menu) {
        const categories = menu.filter((val) => val.type === 'category');
        for (const category of categories) {
            for (const item of category.children) {
                const resolvedUrl = this.urlResolver(item.url);
                if (!isAbsolute(resolvedUrl) && this.router?.isActive(resolvedUrl, ACTIVE_MATCH_OPTIONS)) {
                    return category.label;
                }
            }
        }
        return '';
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: SiteNavigationComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: SiteNavigationComponent, isStandalone: true, selector: "hra-site-navigation", inputs: { navigationMenu: { classPropertyName: "navigationMenu", publicName: "navigationMenu", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: "<ng-scrollbar>\n  <div class=\"scrollbar-container\">\n    <div class=\"heading\">\n      <div class=\"tagline\">Help & Documentation</div>\n      <div class=\"description\">\n        Documentation, guides, and standard operating procedures for Human Reference Atlas usage.\n      </div>\n    </div>\n\n    <mat-divider />\n\n    <div class=\"content\">\n      <mat-nav-list>\n        @for (navMenuItem of navigationMenu(); track navMenuItem) {\n          @if (navMenuItem.type === 'category') {\n            <hra-navigation-category\n              [navigationCategory]=\"navMenuItem\"\n              [expanded]=\"expandedCategory() === navMenuItem.label\"\n              (expandedChange)=\"changeExpandedCategory($event, navMenuItem.label)\"\n            />\n          } @else if (navMenuItem.type === 'item') {\n            <hra-navigation-item [navigationItem]=\"navMenuItem\" />\n          }\n          <mat-divider />\n        }\n      </mat-nav-list>\n    </div>\n  </div>\n</ng-scrollbar>\n", styles: [":host{display:block;background-color:var(--mat-sys-surface-container-low);border-right:.0625rem solid var(--mat-sys-outline);height:calc(100vh - var(--hra-header-height, 3.5rem));position:sticky;top:var(--hra-site-navigation-top-offset, var(--hra-header-height, 3.5rem));width:20rem;--mat-sys-on-surface: light-dark(#1a1c1e, #e2e7ef);--mat-sys-on-surface-variant: light-dark(#414751, #c1c7d4)}:host .scrollbar-container{padding:3rem 1rem}:host mat-nav-list{padding:0}:host{--mat-divider-color: var(--mat-sys-outline-variant);--mat-list-active-indicator-color: rgb(from var(--mat-sys-tertiary) r g b/20%);--mat-list-active-indicator-shape: var(--mat-sys-corner-full);--mat-list-list-item-focus-state-layer-opacity: 0;--mat-list-list-item-hover-state-layer-color: var(--mat-sys-on-surface);--mat-list-list-item-label-text-color: var(--mat-sys-on-surface)}:host .heading{padding:0 .75rem}:host .heading .tagline{color:var(--mat-sys-on-surface);margin-bottom:8px;font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking);font-weight:500}:host .heading .description{color:var(--mat-sys-on-surface-variant);margin-bottom:1.5rem;font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking)}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }, { kind: "ngmodule", type: MatIconModule }, { kind: "ngmodule", type: ButtonsModule }, { kind: "component", type: MatDivider, selector: "mat-divider", inputs: ["vertical", "inset"] }, { kind: "ngmodule", type: MatListModule }, { kind: "component", type: i1$2.MatNavList, selector: "mat-nav-list", exportAs: ["matNavList"] }, { kind: "ngmodule", type: MatExpansionModule }, { kind: "ngmodule", type: MatButtonModule }, { kind: "ngmodule", type: RouterModule }, { kind: "component", type: NavigationCategoryComponent, selector: "hra-navigation-category", inputs: ["navigationCategory", "expanded"], outputs: ["expandedChange"] }, { kind: "component", type: NavigationItemComponent, selector: "hra-navigation-item", inputs: ["navigationItem"] }, { kind: "component", type: NgScrollbar, selector: "ng-scrollbar:not([externalViewport]), [ngScrollbar]", exportAs: ["ngScrollbar"] }, { kind: "ngmodule", type: ScrollingModule }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: SiteNavigationComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-site-navigation', imports: [
                        HraCommonModule,
                        MatIconModule,
                        ButtonsModule,
                        MatDivider,
                        MatListModule,
                        MatExpansionModule,
                        MatButtonModule,
                        RouterModule,
                        NavigationCategoryComponent,
                        NavigationItemComponent,
                        NgScrollbar,
                        ScrollingModule,
                    ], changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-scrollbar>\n  <div class=\"scrollbar-container\">\n    <div class=\"heading\">\n      <div class=\"tagline\">Help & Documentation</div>\n      <div class=\"description\">\n        Documentation, guides, and standard operating procedures for Human Reference Atlas usage.\n      </div>\n    </div>\n\n    <mat-divider />\n\n    <div class=\"content\">\n      <mat-nav-list>\n        @for (navMenuItem of navigationMenu(); track navMenuItem) {\n          @if (navMenuItem.type === 'category') {\n            <hra-navigation-category\n              [navigationCategory]=\"navMenuItem\"\n              [expanded]=\"expandedCategory() === navMenuItem.label\"\n              (expandedChange)=\"changeExpandedCategory($event, navMenuItem.label)\"\n            />\n          } @else if (navMenuItem.type === 'item') {\n            <hra-navigation-item [navigationItem]=\"navMenuItem\" />\n          }\n          <mat-divider />\n        }\n      </mat-nav-list>\n    </div>\n  </div>\n</ng-scrollbar>\n", styles: [":host{display:block;background-color:var(--mat-sys-surface-container-low);border-right:.0625rem solid var(--mat-sys-outline);height:calc(100vh - var(--hra-header-height, 3.5rem));position:sticky;top:var(--hra-site-navigation-top-offset, var(--hra-header-height, 3.5rem));width:20rem;--mat-sys-on-surface: light-dark(#1a1c1e, #e2e7ef);--mat-sys-on-surface-variant: light-dark(#414751, #c1c7d4)}:host .scrollbar-container{padding:3rem 1rem}:host mat-nav-list{padding:0}:host{--mat-divider-color: var(--mat-sys-outline-variant);--mat-list-active-indicator-color: rgb(from var(--mat-sys-tertiary) r g b/20%);--mat-list-active-indicator-shape: var(--mat-sys-corner-full);--mat-list-list-item-focus-state-layer-opacity: 0;--mat-list-list-item-hover-state-layer-color: var(--mat-sys-on-surface);--mat-list-list-item-label-text-color: var(--mat-sys-on-surface)}:host .heading{padding:0 .75rem}:host .heading .tagline{color:var(--mat-sys-on-surface);margin-bottom:8px;font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking);font-weight:500}:host .heading .description{color:var(--mat-sys-on-surface-variant);margin-bottom:1.5rem;font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking)}\n"] }]
        }], ctorParameters: () => [], propDecorators: { navigationMenu: [{ type: i0.Input, args: [{ isSignal: true, alias: "navigationMenu", required: false }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { DOCS_NAVIGATION_MENU, SiteNavigationComponent };
//# sourceMappingURL=hra-ui-design-system-navigation-site-navigation.mjs.map
