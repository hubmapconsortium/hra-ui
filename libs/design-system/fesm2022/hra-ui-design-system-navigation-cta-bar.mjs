import { CommonModule } from '@angular/common';
import * as i0 from '@angular/core';
import { input, booleanAttribute, output, ChangeDetectionStrategy, Component } from '@angular/core';
import * as i1 from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon';
import { LinkDirective } from '@hra-ui/common/router-ext';
import { ButtonsModule } from '@hra-ui/design-system/buttons';
import * as i2 from '@angular/material/button';
import * as i3 from '@hra-ui/design-system/buttons/icon-button';
import * as i4 from '@hra-ui/design-system/buttons/text-hyperlink';

/** A call to action bar that can be displayed at top of the page */
class CtaBarComponent {
    /** Action button text */
    action = input.required(...(ngDevMode ? [{ debugName: "action" }] : /* istanbul ignore next */ []));
    /** Action description */
    description = input.required(...(ngDevMode ? [{ debugName: "description" }] : /* istanbul ignore next */ []));
    /** Url to visit when action button is clicked */
    url = input.required(...(ngDevMode ? [{ debugName: "url" }] : /* istanbul ignore next */ []));
    /** Whether the url is on another site and opens in a new tab */
    external = input(false, { ...(ngDevMode ? { debugName: "external" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    /** Emits when the close button is clicked */
    closeClick = output();
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CtaBarComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.26", type: CtaBarComponent, isStandalone: true, selector: "hra-cta-bar", inputs: { action: { classPropertyName: "action", publicName: "action", isSignal: true, isRequired: true, transformFunction: null }, description: { classPropertyName: "description", publicName: "description", isSignal: true, isRequired: true, transformFunction: null }, url: { classPropertyName: "url", publicName: "url", isSignal: true, isRequired: true, transformFunction: null }, external: { classPropertyName: "external", publicName: "external", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { closeClick: "closeClick" }, ngImport: i0, template: "<div class=\"content\">\n  <span class=\"description\">{{ description() }}</span>\n  <a hraHyperlink class=\"action\" [hraLink]=\"url()\" [hraLinkExternal]=\"external()\">\n    {{ action() }}\n    <mat-icon fontIcon=\"arrow_right_alt\" />\n  </a>\n</div>\n\n<button\n  mat-icon-button\n  hraIconButtonVariant=\"inverse\"\n  aria-label=\"Hide the call to action bar\"\n  (click)=\"closeClick.emit()\"\n>\n  <mat-icon fontIcon=\"close\" />\n</button>\n", styles: [":host{display:flex;align-items:center;padding-inline-end:var(--hra-header-horizontal-padding, .5rem);background-color:var(--mat-sys-inverse-surface)}:host .content{display:flex;flex-grow:1;justify-content:center;align-items:center;min-width:0;padding-inline-start:1rem;font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking)}:host .content .description{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mat-sys-inverse-on-surface)}:host .content .action{display:flex;flex-shrink:0;align-items:center;color:var(--mat-sys-inverse-primary);height:2.5rem;padding:0 .5rem}:host .content .action mat-icon{color:var(--mat-sys-inverse-primary)}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: MatIconModule }, { kind: "component", type: i1.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "ngmodule", type: ButtonsModule }, { kind: "component", type: i2.MatIconButton, selector: "button[mat-icon-button], a[mat-icon-button], button[matIconButton], a[matIconButton]", exportAs: ["matButton", "matAnchor"] }, { kind: "directive", type: i3.IconButtonVariantDirective, selector: "[hraIconButtonVariant]", inputs: ["hraIconButtonVariant"] }, { kind: "directive", type: i4.TextHyperlinkDirective, selector: "a[hraHyperlink]" }, { kind: "directive", type: LinkDirective, selector: "a[hraLink], area[hraLink]", inputs: ["hraLink", "hraLinkExternal", "hraLinkDownload"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CtaBarComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-cta-bar', imports: [CommonModule, MatIconModule, ButtonsModule, LinkDirective], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"content\">\n  <span class=\"description\">{{ description() }}</span>\n  <a hraHyperlink class=\"action\" [hraLink]=\"url()\" [hraLinkExternal]=\"external()\">\n    {{ action() }}\n    <mat-icon fontIcon=\"arrow_right_alt\" />\n  </a>\n</div>\n\n<button\n  mat-icon-button\n  hraIconButtonVariant=\"inverse\"\n  aria-label=\"Hide the call to action bar\"\n  (click)=\"closeClick.emit()\"\n>\n  <mat-icon fontIcon=\"close\" />\n</button>\n", styles: [":host{display:flex;align-items:center;padding-inline-end:var(--hra-header-horizontal-padding, .5rem);background-color:var(--mat-sys-inverse-surface)}:host .content{display:flex;flex-grow:1;justify-content:center;align-items:center;min-width:0;padding-inline-start:1rem;font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking)}:host .content .description{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mat-sys-inverse-on-surface)}:host .content .action{display:flex;flex-shrink:0;align-items:center;color:var(--mat-sys-inverse-primary);height:2.5rem;padding:0 .5rem}:host .content .action mat-icon{color:var(--mat-sys-inverse-primary)}\n"] }]
        }], propDecorators: { action: [{ type: i0.Input, args: [{ isSignal: true, alias: "action", required: true }] }], description: [{ type: i0.Input, args: [{ isSignal: true, alias: "description", required: true }] }], url: [{ type: i0.Input, args: [{ isSignal: true, alias: "url", required: true }] }], external: [{ type: i0.Input, args: [{ isSignal: true, alias: "external", required: false }] }], closeClick: [{ type: i0.Output, args: ["closeClick"] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { CtaBarComponent };
//# sourceMappingURL=hra-ui-design-system-navigation-cta-bar.mjs.map
