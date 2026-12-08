import * as _angular_core from '@angular/core';
import { AnyContentTemplateDef } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/**
 * Expansion panels with a title, an optional description and projected content.
 * Several panels can be open at once.
 */
declare class AccordionComponent {
    /** Panels to display */
    readonly panels: _angular_core.InputSignal<{
        title: string;
        content: {
            [x: string]: unknown;
            component: string;
            classes?: string | string[] | Record<string, any> | undefined;
            styles?: string | Record<string, any> | undefined;
            controllers?: {
                [x: string]: unknown;
                id: string;
            }[] | undefined;
        } | {
            [x: string]: unknown;
            component: string;
            classes?: string | string[] | Record<string, any> | undefined;
            styles?: string | Record<string, any> | undefined;
            controllers?: {
                [x: string]: unknown;
                id: string;
            }[] | undefined;
        }[];
        description?: string | undefined;
    }[]>;
    /** Heading level for the panel headers. Headers are not headings when unset */
    readonly level: _angular_core.InputSignal<number | undefined>;
    /** Whether to show a divider between each panel header and its content */
    readonly divider: _angular_core.InputSignalWithTransform<boolean, unknown>;
    /** Panels with their content coerced to arrays */
    protected readonly panelsWithContent: _angular_core.Signal<{
        content: {
            [x: string]: unknown;
            component: string;
            classes?: string | string[] | Record<string, any> | undefined;
            styles?: string | Record<string, any> | undefined;
            controllers?: {
                [x: string]: unknown;
                id: string;
            }[] | undefined;
        }[];
        title: string;
        description?: string | undefined;
    }[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<AccordionComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<AccordionComponent, "hra-accordion", never, { "panels": { "alias": "panels"; "required": true; "isSignal": true; }; "level": { "alias": "level"; "required": false; "isSignal": true; }; "divider": { "alias": "divider"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

/** Accordion content template definition */
declare const AccordionDef: AnyContentTemplateDef;

/** Accordion panel type */
type AccordionPanel = z.infer<typeof AccordionPanelSchema>;
/** Schema structure of a single accordion panel */
declare const AccordionPanelSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    content: z.ZodUnion<readonly [z.ZodType<{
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
    }, unknown>>, z.ZodArray<z.ZodType<{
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
    }, unknown>>>]>;
}, z.core.$strip>;
/** Schema structure of an accordion */
declare const AccordionSchema: z.ZodObject<{
    classes: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodRecord<z.ZodString, z.ZodAny>]>>;
    styles: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodRecord<z.ZodString, z.ZodAny>]>>;
    controllers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
    }, z.core.$loose>>>;
    component: z.ZodLiteral<"Accordion">;
    level: z.ZodOptional<z.ZodNumber>;
    divider: z.ZodOptional<z.ZodBoolean>;
    panels: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        content: z.ZodUnion<readonly [z.ZodType<{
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
        }, unknown>>, z.ZodArray<z.ZodType<{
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
        }, unknown>>>]>;
    }, z.core.$strip>>;
}, z.core.$strip>;

export { AccordionComponent, AccordionDef, AccordionPanelSchema, AccordionSchema };
export type { AccordionPanel };
