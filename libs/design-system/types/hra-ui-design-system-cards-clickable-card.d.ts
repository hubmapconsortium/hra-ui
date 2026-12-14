import * as _angular_core from '@angular/core';
import { ContentTemplateDef } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/**
 * Card that is one link, named by its label.
 * Optional slots, in order: media (`[hraClickableCardMedia]`), eyebrow, label, description and free content.
 * An optional trailing icon sits in the bottom-right corner and moves right on hover and focus,
 * and media images zoom in slightly.
 * Slots must not hold links, buttons or other controls.
 */
declare class ClickableCardComponent {
    /** Card appearance */
    readonly appearance: _angular_core.InputSignal<"outlined" | "elevated" | "filled">;
    /** Small label above the label */
    readonly eyebrow: _angular_core.InputSignal<string | undefined>;
    /** Card title, also the link's accessible name */
    readonly label: _angular_core.InputSignal<string>;
    /** Supporting text below the label */
    readonly description: _angular_core.InputSignal<string | undefined>;
    /** Url the card links to */
    readonly link: _angular_core.InputSignal<string>;
    /** Whether the link opens in a new tab */
    readonly external: _angular_core.InputSignalWithTransform<boolean, unknown>;
    /** Material icon in the bottom-right corner, such as `arrow_right_alt`. Hidden when unset */
    readonly trailingIcon: _angular_core.InputSignal<string | undefined>;
    /** Heading level of the label */
    readonly level: _angular_core.InputSignalWithTransform<number, unknown>;
    /** Id prefix for the label, description and new tab hint */
    private readonly id;
    /** Id of the label, which names the link */
    protected readonly labelId: string;
    /** Id of the description */
    protected readonly descriptionId: string;
    /** Id of the hint that describes external links */
    protected readonly newTabHintId: string;
    /** Ids of the description and new tab hint, which describe the link */
    protected readonly describedBy: _angular_core.Signal<string | null>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ClickableCardComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ClickableCardComponent, "hra-clickable-card", never, { "appearance": { "alias": "appearance"; "required": false; "isSignal": true; }; "eyebrow": { "alias": "eyebrow"; "required": false; "isSignal": true; }; "label": { "alias": "label"; "required": true; "isSignal": true; }; "description": { "alias": "description"; "required": false; "isSignal": true; }; "link": { "alias": "link"; "required": true; "isSignal": true; }; "external": { "alias": "external"; "required": false; "isSignal": true; }; "trailingIcon": { "alias": "trailingIcon"; "required": false; "isSignal": true; }; "level": { "alias": "level"; "required": false; "isSignal": true; }; }, {}, never, ["[hraClickableCardMedia]", "*"], true, never>;
}

/** Content template definition for the clickable card */
declare const ClickableCardDef: ContentTemplateDef<ClickableCardComponent>;

/** Clickable card appearances */
type ClickableCardAppearance = z.infer<typeof ClickableCardAppearanceSchema>;
/** Schema for clickable card appearances */
declare const ClickableCardAppearanceSchema: z.ZodEnum<{
    outlined: "outlined";
    elevated: "elevated";
    filled: "filled";
}>;
/** Content template clickable card data */
type ClickableCard = z.infer<typeof ClickableCardSchema>;
/** Schema for content template clickable card data */
declare const ClickableCardSchema: z.ZodObject<{
    classes: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodRecord<z.ZodString, z.ZodAny>]>>;
    styles: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodRecord<z.ZodString, z.ZodAny>]>>;
    controllers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
    }, z.core.$loose>>>;
    component: z.ZodLiteral<"ClickableCard">;
    appearance: z.ZodOptional<z.ZodEnum<{
        outlined: "outlined";
        elevated: "elevated";
        filled: "filled";
    }>>;
    media: z.ZodOptional<z.ZodUnion<readonly [z.ZodType<{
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
    }, unknown>>>]>>;
    eyebrow: z.ZodOptional<z.ZodString>;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    link: z.ZodString;
    external: z.ZodOptional<z.ZodBoolean>;
    trailingIcon: z.ZodOptional<z.ZodString>;
    level: z.ZodOptional<z.ZodNumber>;
    content: z.ZodOptional<z.ZodUnion<readonly [z.ZodType<{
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
    }, unknown>>>]>>;
}, z.core.$strip>;

export { ClickableCardAppearanceSchema, ClickableCardComponent, ClickableCardDef, ClickableCardSchema };
export type { ClickableCard, ClickableCardAppearance };
