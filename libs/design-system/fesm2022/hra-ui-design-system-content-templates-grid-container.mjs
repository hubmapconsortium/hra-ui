import * as i0 from '@angular/core';
import { input, ChangeDetectionStrategy, Component } from '@angular/core';
import { HraCommonModule } from '@hra-ui/common';
import { ContentTemplateSchema, AnyContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/**
 * Layout component that allows for grid arrangement of child elements.
 */
class GridContainerComponent {
    /** Minimum item width */
    itemMinWidth = input(...(ngDevMode ? [undefined, { debugName: "itemMinWidth" }] : /* istanbul ignore next */ []));
    /**
     * Maximum number of columns. Empty columns are kept,
     * so grids with the same value line up even when one has fewer items.
     */
    maxColumns = input(...(ngDevMode ? [undefined, { debugName: "maxColumns" }] : /* istanbul ignore next */ []));
    /** Space between rows and columns */
    gap = input(...(ngDevMode ? [undefined, { debugName: "gap" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: GridContainerComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.26", type: GridContainerComponent, isStandalone: true, selector: "hra-grid-container", inputs: { itemMinWidth: { classPropertyName: "itemMinWidth", publicName: "itemMinWidth", isSignal: true, isRequired: false, transformFunction: null }, maxColumns: { classPropertyName: "maxColumns", publicName: "maxColumns", isSignal: true, isRequired: false, transformFunction: null }, gap: { classPropertyName: "gap", publicName: "gap", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class.max-columns": "maxColumns() !== undefined", "style.--hra-grid-container-item-min-width": "itemMinWidth()", "style.--hra-grid-container-max-columns": "maxColumns()", "style.--hra-grid-container-gap": "gap()" } }, ngImport: i0, template: '<ng-content />', isInline: true, styles: [":host{--_hra-grid-container-item-min-width: var(--hra-grid-container-item-min-width, 17rem);--_hra-grid-container-gap: var(--hra-grid-container-gap, 1.5rem);display:grid;gap:var(--_hra-grid-container-gap);grid-template-columns:repeat(auto-fit,minmax(var(--_hra-grid-container-item-min-width),1fr));justify-items:center}:host.max-columns{--_hra-grid-container-max-item-width: calc( (100% - (var(--hra-grid-container-max-columns) - 1) * var(--_hra-grid-container-gap)) / var(--hra-grid-container-max-columns) );grid-template-columns:repeat(auto-fill,minmax(max(var(--_hra-grid-container-item-min-width),var(--_hra-grid-container-max-item-width)),1fr))}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: GridContainerComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-grid-container', imports: [HraCommonModule], template: '<ng-content />', changeDetection: ChangeDetectionStrategy.OnPush, host: {
                        '[class.max-columns]': 'maxColumns() !== undefined',
                        '[style.--hra-grid-container-item-min-width]': 'itemMinWidth()',
                        '[style.--hra-grid-container-max-columns]': 'maxColumns()',
                        '[style.--hra-grid-container-gap]': 'gap()',
                    }, styles: [":host{--_hra-grid-container-item-min-width: var(--hra-grid-container-item-min-width, 17rem);--_hra-grid-container-gap: var(--hra-grid-container-gap, 1.5rem);display:grid;gap:var(--_hra-grid-container-gap);grid-template-columns:repeat(auto-fit,minmax(var(--_hra-grid-container-item-min-width),1fr));justify-items:center}:host.max-columns{--_hra-grid-container-max-item-width: calc( (100% - (var(--hra-grid-container-max-columns) - 1) * var(--_hra-grid-container-gap)) / var(--hra-grid-container-max-columns) );grid-template-columns:repeat(auto-fill,minmax(max(var(--_hra-grid-container-item-min-width),var(--_hra-grid-container-max-item-width)),1fr))}\n"] }]
        }], propDecorators: { itemMinWidth: [{ type: i0.Input, args: [{ isSignal: true, alias: "itemMinWidth", required: false }] }], maxColumns: [{ type: i0.Input, args: [{ isSignal: true, alias: "maxColumns", required: false }] }], gap: [{ type: i0.Input, args: [{ isSignal: true, alias: "gap", required: false }] }] } });

/** Schema structure of a grid container */
const GridContainerSchema = ContentTemplateSchema.extend({
    component: z.literal('GridContainer'),
    itemMinWidth: z.string().optional(),
    maxColumns: z.number().int().positive().optional(),
    gap: z.string().optional(),
    content: AnyContentTemplateSchema.array(),
}).meta({ id: 'GridContainer' });

/** GridContainer content template definition */
const GridContainerDef = {
    component: GridContainerComponent,
    spec: GridContainerSchema,
    projectedProperties: {
        '*': 'content',
    },
};

/**
 * Generated bundle index. Do not edit.
 */

export { GridContainerComponent, GridContainerDef, GridContainerSchema };
//# sourceMappingURL=hra-ui-design-system-content-templates-grid-container.mjs.map
