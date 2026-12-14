import * as i0 from '@angular/core';
import { input, ChangeDetectionStrategy, Component } from '@angular/core';
import * as i2 from '@angular/material/core';
import { MatRippleModule } from '@angular/material/core';
import { HraCommonModule } from '@hra-ui/common';
import * as i1 from '@hra-ui/common/analytics';
import * as i3 from '@hra-ui/common/url';

/** Apps Card Component */
class AppNavButtonComponent {
    /** URL for the icon */
    icon = input.required(...(ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []));
    /** Title of the card */
    tagline = input.required(...(ngDevMode ? [{ debugName: "tagline" }] : /* istanbul ignore next */ []));
    /** Description of the card */
    description = input.required(...(ngDevMode ? [{ debugName: "description" }] : /* istanbul ignore next */ []));
    /** Link of the card */
    link = input.required(...(ngDevMode ? [{ debugName: "link" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: AppNavButtonComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.26", type: AppNavButtonComponent, isStandalone: true, selector: "hra-app-nav-button", inputs: { icon: { classPropertyName: "icon", publicName: "icon", isSignal: true, isRequired: true, transformFunction: null }, tagline: { classPropertyName: "tagline", publicName: "tagline", isSignal: true, isRequired: true, transformFunction: null }, description: { classPropertyName: "description", publicName: "description", isSignal: true, isRequired: true, transformFunction: null }, link: { classPropertyName: "link", publicName: "link", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: "<a matRipple hraFeature=\"app-nav\" hraClickEvent target=\"_blank\" rel=\"noopener noreferrer\" [attr.href]=\"link()\">\n  <img class=\"icon\" alt=\"\" [attr.src]=\"icon() | assetUrl\" />\n  <span class=\"tagline\">{{ tagline() }}</span>\n  <span class=\"description\">{{ description() }}</span>\n</a>\n", styles: [":host{display:block}:host a{display:grid;grid-template:\"icon tagline\" \"icon description\"/min-content auto;column-gap:1rem;align-items:center;max-width:38rem;padding:var(--hra-app-nav-button-padding, .5rem);border-radius:var(--mat-sys-corner-large);text-decoration:none}:host a:hover{background:rgb(from var(--mat-sys-on-surface) r g b/var(--mat-sys-hover-state-layer-opacity))}:host a:active{background:rgb(from var(--mat-sys-on-surface) r g b/var(--mat-sys-pressed-state-layer-opacity))}:host a:focus-visible{outline:2px solid var(--mat-sys-on-surface);outline-offset:-2px}:host a .icon{grid-area:icon;height:3.5rem;width:3.5rem}:host a .tagline{grid-area:tagline;color:var(--mat-sys-on-surface);font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking);font-weight:600}:host a .description{grid-area:description;color:var(--mat-sys-on-surface-variant);font:var(--mat-sys-body-small);letter-spacing:var(--mat-sys-body-small-tracking)}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }, { kind: "directive", type: i1.ClickEventDirective, selector: "[hraClickEvent]", inputs: ["hraClickEvent", "hraClickEventTriggerOn", "hraClickEventDisabled"], exportAs: ["hraClickEvent"] }, { kind: "directive", type: i1.FeatureDirective, selector: "[hraFeature]", inputs: ["hraFeature"] }, { kind: "ngmodule", type: MatRippleModule }, { kind: "directive", type: i2.MatRipple, selector: "[mat-ripple], [matRipple]", inputs: ["matRippleColor", "matRippleUnbounded", "matRippleCentered", "matRippleRadius", "matRippleAnimation", "matRippleDisabled", "matRippleTrigger"], exportAs: ["matRipple"] }, { kind: "pipe", type: i3.AssetUrlPipe, name: "assetUrl" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: AppNavButtonComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-app-nav-button', imports: [HraCommonModule, MatRippleModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<a matRipple hraFeature=\"app-nav\" hraClickEvent target=\"_blank\" rel=\"noopener noreferrer\" [attr.href]=\"link()\">\n  <img class=\"icon\" alt=\"\" [attr.src]=\"icon() | assetUrl\" />\n  <span class=\"tagline\">{{ tagline() }}</span>\n  <span class=\"description\">{{ description() }}</span>\n</a>\n", styles: [":host{display:block}:host a{display:grid;grid-template:\"icon tagline\" \"icon description\"/min-content auto;column-gap:1rem;align-items:center;max-width:38rem;padding:var(--hra-app-nav-button-padding, .5rem);border-radius:var(--mat-sys-corner-large);text-decoration:none}:host a:hover{background:rgb(from var(--mat-sys-on-surface) r g b/var(--mat-sys-hover-state-layer-opacity))}:host a:active{background:rgb(from var(--mat-sys-on-surface) r g b/var(--mat-sys-pressed-state-layer-opacity))}:host a:focus-visible{outline:2px solid var(--mat-sys-on-surface);outline-offset:-2px}:host a .icon{grid-area:icon;height:3.5rem;width:3.5rem}:host a .tagline{grid-area:tagline;color:var(--mat-sys-on-surface);font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking);font-weight:600}:host a .description{grid-area:description;color:var(--mat-sys-on-surface-variant);font:var(--mat-sys-body-small);letter-spacing:var(--mat-sys-body-small-tracking)}\n"] }]
        }], propDecorators: { icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: true }] }], tagline: [{ type: i0.Input, args: [{ isSignal: true, alias: "tagline", required: true }] }], description: [{ type: i0.Input, args: [{ isSignal: true, alias: "description", required: true }] }], link: [{ type: i0.Input, args: [{ isSignal: true, alias: "link", required: true }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { AppNavButtonComponent };
//# sourceMappingURL=hra-ui-design-system-buttons-app-nav-button.mjs.map
