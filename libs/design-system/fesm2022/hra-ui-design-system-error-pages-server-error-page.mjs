import * as i0 from '@angular/core';
import { input, ChangeDetectionStrategy, Component } from '@angular/core';
import * as i3 from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon';
import * as i5 from '@angular/router';
import { RouterModule } from '@angular/router';
import { HraCommonModule } from '@hra-ui/common';
import { ButtonsModule } from '@hra-ui/design-system/buttons';
import * as i1 from '@hra-ui/common/analytics';
import * as i2 from '@angular/material/button';
import * as i4 from '@hra-ui/design-system/buttons/button';

/**
 * Server Error Page Component
 * - Displays a 500 error page when there is an internal server error.
 */
class ServerErrorPageComponent {
    /** Link for the report issue CTA */
    reportIssueLink = input.required(...(ngDevMode ? [{ debugName: "reportIssueLink" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: ServerErrorPageComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.26", type: ServerErrorPageComponent, isStandalone: true, selector: "hra-server-error-page", inputs: { reportIssueLink: { classPropertyName: "reportIssueLink", publicName: "reportIssueLink", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: "<div class=\"title\">Oops! We\u2019re having a moment.</div>\n<div class=\"description\">Try refreshing the page or report the issue if it continues.</div>\n<div class=\"actions\" hraFeature=\"server-error-page\">\n  <button mat-button hraCtaButton hraButtonVariant=\"primary\" hraClickEvent [routerLink]=\"reportIssueLink()\">\n    Report issue\n    <mat-icon iconPositionEnd fontIcon=\"arrow_right_alt\" />\n  </button>\n  <button mat-button hraCtaButton hraButtonVariant=\"secondary\" hraClickEvent routerLink=\"/\">\n    Go to homepage\n    <mat-icon iconPositionEnd fontIcon=\"arrow_right_alt\" />\n  </button>\n</div>\n", styles: [":host{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:1rem 4rem;height:calc(100vh - var(--hra-header-height, 3.5rem));background-color:var(--mat-sys-secondary-container)}:host .title{font:var(--mat-sys-display-medium);letter-spacing:var(--mat-sys-display-medium-tracking);margin-bottom:.5rem;text-align:center}:host .description{font:var(--mat-sys-title-medium);letter-spacing:var(--mat-sys-title-medium-tracking);color:var(--mat-sys-primary);margin-bottom:4rem;text-align:center}:host .actions{display:flex;gap:4rem}@media only screen and (max-width:639px){:host{padding:1rem}}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }, { kind: "directive", type: i1.ClickEventDirective, selector: "[hraClickEvent]", inputs: ["hraClickEvent", "hraClickEventTriggerOn", "hraClickEventDisabled"], exportAs: ["hraClickEvent"] }, { kind: "directive", type: i1.FeatureDirective, selector: "[hraFeature]", inputs: ["hraFeature"] }, { kind: "ngmodule", type: ButtonsModule }, { kind: "component", type: i2.MatButton, selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ", inputs: ["matButton"], exportAs: ["matButton", "matAnchor"] }, { kind: "component", type: i3.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "directive", type: i4.ButtonVariantDirective, selector: "button[mat-button][hraButtonVariant], a[mat-button][hraButtonVariant]", inputs: ["hraButtonVariant"] }, { kind: "directive", type: i4.CtaButtonDirective, selector: "button[mat-button][hraCtaButton], a[mat-button][hraCtaButton]" }, { kind: "ngmodule", type: MatIconModule }, { kind: "ngmodule", type: RouterModule }, { kind: "directive", type: i5.RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: ServerErrorPageComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-server-error-page', imports: [HraCommonModule, ButtonsModule, MatIconModule, RouterModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"title\">Oops! We\u2019re having a moment.</div>\n<div class=\"description\">Try refreshing the page or report the issue if it continues.</div>\n<div class=\"actions\" hraFeature=\"server-error-page\">\n  <button mat-button hraCtaButton hraButtonVariant=\"primary\" hraClickEvent [routerLink]=\"reportIssueLink()\">\n    Report issue\n    <mat-icon iconPositionEnd fontIcon=\"arrow_right_alt\" />\n  </button>\n  <button mat-button hraCtaButton hraButtonVariant=\"secondary\" hraClickEvent routerLink=\"/\">\n    Go to homepage\n    <mat-icon iconPositionEnd fontIcon=\"arrow_right_alt\" />\n  </button>\n</div>\n", styles: [":host{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:1rem 4rem;height:calc(100vh - var(--hra-header-height, 3.5rem));background-color:var(--mat-sys-secondary-container)}:host .title{font:var(--mat-sys-display-medium);letter-spacing:var(--mat-sys-display-medium-tracking);margin-bottom:.5rem;text-align:center}:host .description{font:var(--mat-sys-title-medium);letter-spacing:var(--mat-sys-title-medium-tracking);color:var(--mat-sys-primary);margin-bottom:4rem;text-align:center}:host .actions{display:flex;gap:4rem}@media only screen and (max-width:639px){:host{padding:1rem}}\n"] }]
        }], propDecorators: { reportIssueLink: [{ type: i0.Input, args: [{ isSignal: true, alias: "reportIssueLink", required: true }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { ServerErrorPageComponent };
//# sourceMappingURL=hra-ui-design-system-error-pages-server-error-page.mjs.map
