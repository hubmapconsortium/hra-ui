import { coerceArray } from '@angular/cdk/coercion';
import * as i0 from '@angular/core';
import { input, booleanAttribute, computed, ChangeDetectionStrategy, Component } from '@angular/core';
import * as i1 from '@angular/material/divider';
import { MatDividerModule } from '@angular/material/divider';
import * as i2 from '@angular/material/expansion';
import { MatExpansionModule } from '@angular/material/expansion';
import { ContentTemplateOutletDirective, ProjectedContentTemplateSchema, ContentTemplateSchema } from '@hra-ui/cdk/content-template';
import { HraCommonModule } from '@hra-ui/common';
import * as z from 'zod';

/**
 * Expansion panels with a title, an optional description and projected content.
 * Several panels can be open at once.
 */
class AccordionComponent {
    /** Panels to display */
    panels = input.required(...(ngDevMode ? [{ debugName: "panels" }] : /* istanbul ignore next */ []));
    /** Heading level for the panel headers. Headers are not headings when unset */
    level = input(...(ngDevMode ? [undefined, { debugName: "level" }] : /* istanbul ignore next */ []));
    /** Whether to show a divider between each panel header and its content */
    divider = input(false, { ...(ngDevMode ? { debugName: "divider" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    /** Panels with their content coerced to arrays */
    panelsWithContent = computed(() => this.panels().map((panel) => ({ ...panel, content: coerceArray(panel.content) })), ...(ngDevMode ? [{ debugName: "panelsWithContent" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: AccordionComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: AccordionComponent, isStandalone: true, selector: "hra-accordion", inputs: { panels: { classPropertyName: "panels", publicName: "panels", isSignal: true, isRequired: true, transformFunction: null }, level: { classPropertyName: "level", publicName: "level", isSignal: true, isRequired: false, transformFunction: null }, divider: { classPropertyName: "divider", publicName: "divider", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: "<mat-accordion multi>\n  @for (panel of panelsWithContent(); track $index) {\n    <mat-expansion-panel>\n      <div\n        ngProjectAs=\"mat-expansion-panel-header\"\n        [attr.role]=\"level() ? 'heading' : null\"\n        [attr.aria-level]=\"level() ?? null\"\n      >\n        <mat-expansion-panel-header>\n          <mat-panel-title>{{ panel.title }}</mat-panel-title>\n          @if (panel.description) {\n            <mat-panel-description>{{ panel.description }}</mat-panel-description>\n          }\n        </mat-expansion-panel-header>\n      </div>\n\n      @if (divider()) {\n        <mat-divider class=\"divider\" />\n      }\n\n      <div class=\"content\">\n        @for (item of panel.content; track $index) {\n          <ng-container *hraContentTemplateOutlet=\"item\" />\n        }\n      </div>\n    </mat-expansion-panel>\n  }\n</mat-accordion>\n", styles: [":host{display:block;--mat-expansion-header-collapsed-state-height: auto;--mat-expansion-header-expanded-state-height: auto;--mat-expansion-header-text-font: var(--mat-sys-body-large-font);--mat-expansion-header-text-weight: 500;--mat-divider-color: var(--mat-sys-outline-variant)}.mat-expansion-panel-header{box-sizing:border-box;gap:1rem;min-height:3rem;padding-block:.75rem}.mat-expansion-panel-header.mat-expanded{min-height:4rem}.mat-expansion-panel-header ::ng-deep .mat-content{flex-direction:column;align-items:flex-start}.mat-expansion-panel-header-title,.mat-expansion-panel-header-description{margin:0}.mat-expansion-panel-header-description{font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking)}.divider{margin-bottom:1rem}.content{display:flex;flex-direction:column;gap:1.5rem}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }, { kind: "directive", type: ContentTemplateOutletDirective, selector: "[hraContentTemplateOutlet]", inputs: ["hraContentTemplateOutlet"] }, { kind: "ngmodule", type: MatDividerModule }, { kind: "component", type: i1.MatDivider, selector: "mat-divider", inputs: ["vertical", "inset"] }, { kind: "ngmodule", type: MatExpansionModule }, { kind: "directive", type: i2.MatAccordion, selector: "mat-accordion", inputs: ["hideToggle", "displayMode", "togglePosition"], exportAs: ["matAccordion"] }, { kind: "component", type: i2.MatExpansionPanel, selector: "mat-expansion-panel", inputs: ["hideToggle", "togglePosition"], outputs: ["afterExpand", "afterCollapse"], exportAs: ["matExpansionPanel"] }, { kind: "component", type: i2.MatExpansionPanelHeader, selector: "mat-expansion-panel-header", inputs: ["expandedHeight", "collapsedHeight", "tabIndex"] }, { kind: "directive", type: i2.MatExpansionPanelTitle, selector: "mat-panel-title" }, { kind: "directive", type: i2.MatExpansionPanelDescription, selector: "mat-panel-description" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: AccordionComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-accordion', imports: [HraCommonModule, ContentTemplateOutletDirective, MatDividerModule, MatExpansionModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<mat-accordion multi>\n  @for (panel of panelsWithContent(); track $index) {\n    <mat-expansion-panel>\n      <div\n        ngProjectAs=\"mat-expansion-panel-header\"\n        [attr.role]=\"level() ? 'heading' : null\"\n        [attr.aria-level]=\"level() ?? null\"\n      >\n        <mat-expansion-panel-header>\n          <mat-panel-title>{{ panel.title }}</mat-panel-title>\n          @if (panel.description) {\n            <mat-panel-description>{{ panel.description }}</mat-panel-description>\n          }\n        </mat-expansion-panel-header>\n      </div>\n\n      @if (divider()) {\n        <mat-divider class=\"divider\" />\n      }\n\n      <div class=\"content\">\n        @for (item of panel.content; track $index) {\n          <ng-container *hraContentTemplateOutlet=\"item\" />\n        }\n      </div>\n    </mat-expansion-panel>\n  }\n</mat-accordion>\n", styles: [":host{display:block;--mat-expansion-header-collapsed-state-height: auto;--mat-expansion-header-expanded-state-height: auto;--mat-expansion-header-text-font: var(--mat-sys-body-large-font);--mat-expansion-header-text-weight: 500;--mat-divider-color: var(--mat-sys-outline-variant)}.mat-expansion-panel-header{box-sizing:border-box;gap:1rem;min-height:3rem;padding-block:.75rem}.mat-expansion-panel-header.mat-expanded{min-height:4rem}.mat-expansion-panel-header ::ng-deep .mat-content{flex-direction:column;align-items:flex-start}.mat-expansion-panel-header-title,.mat-expansion-panel-header-description{margin:0}.mat-expansion-panel-header-description{font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking)}.divider{margin-bottom:1rem}.content{display:flex;flex-direction:column;gap:1.5rem}\n"] }]
        }], propDecorators: { panels: [{ type: i0.Input, args: [{ isSignal: true, alias: "panels", required: true }] }], level: [{ type: i0.Input, args: [{ isSignal: true, alias: "level", required: false }] }], divider: [{ type: i0.Input, args: [{ isSignal: true, alias: "divider", required: false }] }] } });

/** Schema structure of a single accordion panel */
const AccordionPanelSchema = z
    .object({
    title: z.string(),
    description: z.string().optional(),
    content: ProjectedContentTemplateSchema,
})
    .meta({ id: 'AccordionPanel' });
/** Schema structure of an accordion */
const AccordionSchema = ContentTemplateSchema.extend({
    component: z.literal('Accordion'),
    level: z.number().int().gte(1).lte(6).optional(),
    divider: z.boolean().optional(),
    panels: AccordionPanelSchema.array(),
}).meta({ id: 'Accordion' });

/** Accordion content template definition */
const AccordionDef = {
    component: AccordionComponent,
    spec: AccordionSchema,
};

/**
 * Generated bundle index. Do not edit.
 */

export { AccordionComponent, AccordionDef, AccordionPanelSchema, AccordionSchema };
//# sourceMappingURL=hra-ui-design-system-content-templates-accordion.mjs.map
