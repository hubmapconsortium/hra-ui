import * as _angular_core from '@angular/core';
import { AnyContentTemplateDef } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/**
 * Layout component that allows for grid arrangement of child elements.
 */
declare class GridContainerComponent {
    /** Minimum item width */
    readonly itemMinWidth: _angular_core.InputSignal<string | undefined>;
    /**
     * Maximum number of columns. Empty columns are kept,
     * so grids with the same value line up even when one has fewer items.
     */
    readonly maxColumns: _angular_core.InputSignal<number | undefined>;
    /** Space between rows and columns */
    readonly gap: _angular_core.InputSignal<string | undefined>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<GridContainerComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<GridContainerComponent, "hra-grid-container", never, { "itemMinWidth": { "alias": "itemMinWidth"; "required": false; "isSignal": true; }; "maxColumns": { "alias": "maxColumns"; "required": false; "isSignal": true; }; "gap": { "alias": "gap"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

/** GridContainer content template definition */
declare const GridContainerDef: AnyContentTemplateDef;

/** Schema structure of a grid container */
declare const GridContainerSchema: z.ZodObject<{
    classes: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodRecord<z.ZodString, z.ZodAny>]>>;
    styles: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodRecord<z.ZodString, z.ZodAny>]>>;
    controllers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
    }, z.core.$loose>>>;
    component: z.ZodLiteral<"GridContainer">;
    itemMinWidth: z.ZodOptional<z.ZodString>;
    maxColumns: z.ZodOptional<z.ZodNumber>;
    gap: z.ZodOptional<z.ZodString>;
    content: z.ZodArray<z.ZodType<{
        [x: string]: unknown;
        component: string;
        classes?: string | string[] | Record<string, any> | undefined;
        styles?: string | Record<string, any> | undefined;
        controllers?: {
            [x: string]: unknown;
            id: string;
        }[] | undefined;
    }, unknown, z.core.$ZodTypeInternals<{
        [x: string]: unknown;
        component: string;
        classes?: string | string[] | Record<string, any> | undefined;
        styles?: string | Record<string, any> | undefined;
        controllers?: {
            [x: string]: unknown;
            id: string;
        }[] | undefined;
    }, unknown>>>;
}, z.core.$strip>;

export { GridContainerComponent, GridContainerDef, GridContainerSchema };
