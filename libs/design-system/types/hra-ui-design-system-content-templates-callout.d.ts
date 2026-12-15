import * as _angular_core from '@angular/core';
import { ContentTemplateDef } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/**
 * Highlighted note with an icon and markdown text.
 */
declare class CalloutComponent {
    /** Material Symbols icon name */
    readonly icon: _angular_core.InputSignal<string>;
    /** Markdown text */
    readonly description: _angular_core.InputSignal<string | undefined>;
    /** Background color */
    readonly backgroundColor: _angular_core.InputSignal<string | undefined>;
    /** Text color */
    readonly textColor: _angular_core.InputSignal<string | undefined>;
    /** Icon and border color */
    readonly iconColor: _angular_core.InputSignal<string | undefined>;
    /** Border width; `0px` hides the border */
    readonly borderWidth: _angular_core.InputSignal<string | undefined>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<CalloutComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<CalloutComponent, "hra-callout", never, { "icon": { "alias": "icon"; "required": false; "isSignal": true; }; "description": { "alias": "description"; "required": false; "isSignal": true; }; "backgroundColor": { "alias": "backgroundColor"; "required": false; "isSignal": true; }; "textColor": { "alias": "textColor"; "required": false; "isSignal": true; }; "iconColor": { "alias": "iconColor"; "required": false; "isSignal": true; }; "borderWidth": { "alias": "borderWidth"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

/** Content template definition for CalloutComponent */
declare const CalloutDef: ContentTemplateDef<CalloutComponent>;

/** Callout component data */
type Callout = z.infer<typeof CalloutSchema>;
/** Schema for a callout */
declare const CalloutSchema: z.ZodObject<{
    classes: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodRecord<z.ZodString, z.ZodAny>]>>;
    styles: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodRecord<z.ZodString, z.ZodAny>]>>;
    controllers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
    }, z.core.$loose>>>;
    component: z.ZodLiteral<"Callout">;
    icon: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    backgroundColor: z.ZodOptional<z.ZodString>;
    textColor: z.ZodOptional<z.ZodString>;
    iconColor: z.ZodOptional<z.ZodString>;
    borderWidth: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;

export { CalloutComponent, CalloutDef, CalloutSchema };
export type { Callout };
