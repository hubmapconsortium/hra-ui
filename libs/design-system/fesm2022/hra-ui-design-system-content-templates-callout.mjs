import * as i0 from '@angular/core';
import { input, ChangeDetectionStrategy, Component } from '@angular/core';
import * as i1 from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon';
import { MarkdownComponent } from '@hra-ui/design-system/content-templates/markdown';
import { ContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/**
 * Highlighted note with an icon and markdown text.
 */
class CalloutComponent {
    /** Material Symbols icon name */
    icon = input('info', ...(ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []));
    /** Markdown text */
    description = input(...(ngDevMode ? [undefined, { debugName: "description" }] : /* istanbul ignore next */ []));
    /** Background color */
    backgroundColor = input(...(ngDevMode ? [undefined, { debugName: "backgroundColor" }] : /* istanbul ignore next */ []));
    /** Text color */
    textColor = input(...(ngDevMode ? [undefined, { debugName: "textColor" }] : /* istanbul ignore next */ []));
    /** Icon and border color */
    iconColor = input(...(ngDevMode ? [undefined, { debugName: "iconColor" }] : /* istanbul ignore next */ []));
    /** Border width; `0px` hides the border */
    borderWidth = input(...(ngDevMode ? [undefined, { debugName: "borderWidth" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CalloutComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.26", type: CalloutComponent, isStandalone: true, selector: "hra-callout", inputs: { icon: { classPropertyName: "icon", publicName: "icon", isSignal: true, isRequired: false, transformFunction: null }, description: { classPropertyName: "description", publicName: "description", isSignal: true, isRequired: false, transformFunction: null }, backgroundColor: { classPropertyName: "backgroundColor", publicName: "backgroundColor", isSignal: true, isRequired: false, transformFunction: null }, textColor: { classPropertyName: "textColor", publicName: "textColor", isSignal: true, isRequired: false, transformFunction: null }, iconColor: { classPropertyName: "iconColor", publicName: "iconColor", isSignal: true, isRequired: false, transformFunction: null }, borderWidth: { classPropertyName: "borderWidth", publicName: "borderWidth", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "style.--hra-callout-background-color": "backgroundColor()", "style.--hra-callout-text-color": "textColor()", "style.--hra-callout-icon-color": "iconColor()", "style.--hra-callout-border-width": "borderWidth()" } }, ngImport: i0, template: "<mat-icon class=\"icon\" [fontIcon]=\"icon()\" />\n<hra-markdown class=\"description\" [data]=\"description()\" />\n", styles: [":host{--_hra-callout-text-color: var(--hra-callout-text-color, light-dark(#434751, #c3c6d3));--_hra-callout-icon-color: var(--hra-callout-icon-color, light-dark(#185bbb, #aec6ff));font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking);--mat-sys-tertiary: var(--_hra-callout-text-color);display:flex;align-items:flex-start;gap:1rem;padding:1rem;border:var(--hra-callout-border-width, 1px) solid var(--_hra-callout-icon-color);border-radius:var(--mat-sys-corner-small);background-color:var(--hra-callout-background-color, light-dark(#edf0ff, #004395));color:var(--_hra-callout-text-color)}:host .icon{flex-shrink:0;color:var(--_hra-callout-icon-color)}:host .description{flex:1;min-width:0}\n"], dependencies: [{ kind: "ngmodule", type: MatIconModule }, { kind: "component", type: i1.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "component", type: MarkdownComponent, selector: "hra-markdown", inputs: ["data", "src"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CalloutComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-callout', imports: [MatIconModule, MarkdownComponent], changeDetection: ChangeDetectionStrategy.OnPush, host: {
                        '[style.--hra-callout-background-color]': 'backgroundColor()',
                        '[style.--hra-callout-text-color]': 'textColor()',
                        '[style.--hra-callout-icon-color]': 'iconColor()',
                        '[style.--hra-callout-border-width]': 'borderWidth()',
                    }, template: "<mat-icon class=\"icon\" [fontIcon]=\"icon()\" />\n<hra-markdown class=\"description\" [data]=\"description()\" />\n", styles: [":host{--_hra-callout-text-color: var(--hra-callout-text-color, light-dark(#434751, #c3c6d3));--_hra-callout-icon-color: var(--hra-callout-icon-color, light-dark(#185bbb, #aec6ff));font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking);--mat-sys-tertiary: var(--_hra-callout-text-color);display:flex;align-items:flex-start;gap:1rem;padding:1rem;border:var(--hra-callout-border-width, 1px) solid var(--_hra-callout-icon-color);border-radius:var(--mat-sys-corner-small);background-color:var(--hra-callout-background-color, light-dark(#edf0ff, #004395));color:var(--_hra-callout-text-color)}:host .icon{flex-shrink:0;color:var(--_hra-callout-icon-color)}:host .description{flex:1;min-width:0}\n"] }]
        }], propDecorators: { icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: false }] }], description: [{ type: i0.Input, args: [{ isSignal: true, alias: "description", required: false }] }], backgroundColor: [{ type: i0.Input, args: [{ isSignal: true, alias: "backgroundColor", required: false }] }], textColor: [{ type: i0.Input, args: [{ isSignal: true, alias: "textColor", required: false }] }], iconColor: [{ type: i0.Input, args: [{ isSignal: true, alias: "iconColor", required: false }] }], borderWidth: [{ type: i0.Input, args: [{ isSignal: true, alias: "borderWidth", required: false }] }] } });

/** Schema for a callout */
const CalloutSchema = ContentTemplateSchema.extend({
    component: z.literal('Callout'),
    icon: z.string().optional(),
    description: z.string().optional(),
    backgroundColor: z.string().optional(),
    textColor: z.string().optional(),
    iconColor: z.string().optional(),
    borderWidth: z.string().optional(),
}).meta({ id: 'Callout' });

/** Content template definition for CalloutComponent */
const CalloutDef = {
    component: CalloutComponent,
    spec: CalloutSchema,
};

/**
 * Generated bundle index. Do not edit.
 */

export { CalloutComponent, CalloutDef, CalloutSchema };
//# sourceMappingURL=hra-ui-design-system-content-templates-callout.mjs.map
