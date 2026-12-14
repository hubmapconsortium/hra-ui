import { _IdGenerator } from '@angular/cdk/a11y';
import * as i0 from '@angular/core';
import { input, booleanAttribute, numberAttribute, inject, computed, ChangeDetectionStrategy, Component } from '@angular/core';
import * as i1 from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon';
import { LinkDirective } from '@hra-ui/common/router-ext';
import { ContentTemplateSchema, ProjectedContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/**
 * Card that is one link, named by its label.
 * Optional slots, in order: media (`[hraClickableCardMedia]`), eyebrow, label, description and free content.
 * An optional trailing icon sits in the bottom-right corner and moves right on hover and focus,
 * and media images zoom in slightly.
 * Slots must not hold links, buttons or other controls.
 */
class ClickableCardComponent {
    /** Card appearance */
    appearance = input('outlined', ...(ngDevMode ? [{ debugName: "appearance" }] : /* istanbul ignore next */ []));
    /** Small label above the label */
    eyebrow = input(...(ngDevMode ? [undefined, { debugName: "eyebrow" }] : /* istanbul ignore next */ []));
    /** Card title, also the link's accessible name */
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
    /** Supporting text below the label */
    description = input(...(ngDevMode ? [undefined, { debugName: "description" }] : /* istanbul ignore next */ []));
    /** Url the card links to */
    link = input.required(...(ngDevMode ? [{ debugName: "link" }] : /* istanbul ignore next */ []));
    /** Whether the link opens in a new tab */
    external = input(false, { ...(ngDevMode ? { debugName: "external" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
    /** Material icon in the bottom-right corner, such as `arrow_right_alt`. Hidden when unset */
    trailingIcon = input(...(ngDevMode ? [undefined, { debugName: "trailingIcon" }] : /* istanbul ignore next */ []));
    /** Heading level of the label */
    level = input(3, { ...(ngDevMode ? { debugName: "level" } : /* istanbul ignore next */ {}), transform: numberAttribute });
    /** Id prefix for the label, description and new tab hint */
    id = inject(_IdGenerator).getId('hra-clickable-card-');
    /** Id of the label, which names the link */
    labelId = `${this.id}-label`;
    /** Id of the description */
    descriptionId = `${this.id}-description`;
    /** Id of the hint that describes external links */
    newTabHintId = `${this.id}-new-tab-hint`;
    /** Ids of the description and new tab hint, which describe the link */
    describedBy = computed(() => {
        const ids = [this.description() && this.descriptionId, this.external() && this.newTabHintId];
        return ids.filter(Boolean).join(' ') || null;
    }, ...(ngDevMode ? [{ debugName: "describedBy" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: ClickableCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: ClickableCardComponent, isStandalone: true, selector: "hra-clickable-card", inputs: { appearance: { classPropertyName: "appearance", publicName: "appearance", isSignal: true, isRequired: false, transformFunction: null }, eyebrow: { classPropertyName: "eyebrow", publicName: "eyebrow", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, description: { classPropertyName: "description", publicName: "description", isSignal: true, isRequired: false, transformFunction: null }, link: { classPropertyName: "link", publicName: "link", isSignal: true, isRequired: true, transformFunction: null }, external: { classPropertyName: "external", publicName: "external", isSignal: true, isRequired: false, transformFunction: null }, trailingIcon: { classPropertyName: "trailingIcon", publicName: "trailingIcon", isSignal: true, isRequired: false, transformFunction: null }, level: { classPropertyName: "level", publicName: "level", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "\"hra-clickable-card-appearance-\" + appearance()" } }, ngImport: i0, template: "<a\n  class=\"link\"\n  [hraLink]=\"link()\"\n  [hraLinkExternal]=\"external()\"\n  [attr.aria-labelledby]=\"labelId\"\n  [attr.aria-describedby]=\"describedBy()\"\n>\n  <div class=\"media\"><ng-content select=\"[hraClickableCardMedia]\" /></div>\n\n  <div class=\"content\">\n    @if (eyebrow(); as text) {\n      <div class=\"eyebrow\">{{ text }}</div>\n    }\n\n    <div class=\"label\" role=\"heading\" [attr.aria-level]=\"level()\" [id]=\"labelId\">{{ label() }}</div>\n\n    @if (description(); as text) {\n      <p class=\"description\" [id]=\"descriptionId\">{{ text }}</p>\n    }\n\n    <div class=\"free-content\"><ng-content /></div>\n  </div>\n\n  @if (trailingIcon(); as icon) {\n    <mat-icon class=\"trailing-icon\">{{ icon }}</mat-icon>\n  }\n</a>\n\n@if (external()) {\n  <span hidden [id]=\"newTabHintId\">Opens in a new tab</span>\n}\n", styles: [":host{--mat-sys-on-surface: light-dark(#1a1c1e, #e2e7ef);--mat-sys-on-surface-variant: light-dark(#414751, #c1c7d4);--mat-sys-surface-bright: light-dark(#fcfbfd, #36393d);display:flex;flex-direction:column;font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking);color:var(--mat-sys-on-surface-variant)}.link{position:relative;display:flex;flex-direction:column;flex-grow:1;gap:1rem;padding:1rem;border-radius:var(--mat-sys-corner-medium);color:inherit;text-decoration:none;outline:none}.link:before{content:\"\";position:absolute;inset:0;border-radius:inherit;background-color:var(--mat-sys-on-surface);opacity:0;pointer-events:none}.link:hover:before{opacity:var(--mat-sys-hover-state-layer-opacity)}.link:active:before{opacity:var(--mat-sys-pressed-state-layer-opacity)}.link:focus-visible{outline:2px solid var(--mat-sys-on-surface);outline-offset:-2px}:host(.hra-clickable-card-appearance-outlined) .link{background-color:var(--mat-sys-surface-bright);border:1px solid var(--mat-sys-outline-variant)}:host(.hra-clickable-card-appearance-elevated) .link{background-color:var(--mat-sys-surface-container-low);box-shadow:var(--mat-sys-level1)}:host(.hra-clickable-card-appearance-filled) .link{background-color:var(--mat-sys-surface-container-highest)}.media:empty,.free-content:empty{display:none}.media:has(img){overflow:hidden;border-radius:var(--mat-sys-corner-small)}.media ::ng-deep img{display:block}@media(prefers-reduced-motion:no-preference){.media ::ng-deep img{transition:transform .2s cubic-bezier(.2,0,0,1)}.link:hover .media ::ng-deep img,.link:focus-visible .media ::ng-deep img{transform:scale(1.05)}}.content{display:flex;flex-direction:column;flex-grow:1;gap:.5rem}.eyebrow{font:var(--mat-sys-body-small);letter-spacing:var(--mat-sys-body-small-tracking);font-weight:600;text-transform:uppercase;color:var(--mat-sys-on-primary-container)}.label{font:var(--mat-sys-title-small);letter-spacing:var(--mat-sys-title-small-tracking);font-family:var(--mat-sys-body-large-font);color:var(--mat-sys-on-surface)}.description{margin:0}.trailing-icon{align-self:flex-end;color:var(--mat-sys-on-surface-variant)}@media(prefers-reduced-motion:no-preference){.trailing-icon{transition:transform .2s cubic-bezier(.2,0,0,1)}.link:hover .trailing-icon,.link:focus-visible .trailing-icon{transform:translate(.25rem)}}\n"], dependencies: [{ kind: "ngmodule", type: MatIconModule }, { kind: "component", type: i1.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "directive", type: LinkDirective, selector: "a[hraLink], area[hraLink]", inputs: ["hraLink", "hraLinkExternal", "hraLinkDownload"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: ClickableCardComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-clickable-card', imports: [MatIconModule, LinkDirective], changeDetection: ChangeDetectionStrategy.OnPush, host: {
                        '[class]': '"hra-clickable-card-appearance-" + appearance()',
                    }, template: "<a\n  class=\"link\"\n  [hraLink]=\"link()\"\n  [hraLinkExternal]=\"external()\"\n  [attr.aria-labelledby]=\"labelId\"\n  [attr.aria-describedby]=\"describedBy()\"\n>\n  <div class=\"media\"><ng-content select=\"[hraClickableCardMedia]\" /></div>\n\n  <div class=\"content\">\n    @if (eyebrow(); as text) {\n      <div class=\"eyebrow\">{{ text }}</div>\n    }\n\n    <div class=\"label\" role=\"heading\" [attr.aria-level]=\"level()\" [id]=\"labelId\">{{ label() }}</div>\n\n    @if (description(); as text) {\n      <p class=\"description\" [id]=\"descriptionId\">{{ text }}</p>\n    }\n\n    <div class=\"free-content\"><ng-content /></div>\n  </div>\n\n  @if (trailingIcon(); as icon) {\n    <mat-icon class=\"trailing-icon\">{{ icon }}</mat-icon>\n  }\n</a>\n\n@if (external()) {\n  <span hidden [id]=\"newTabHintId\">Opens in a new tab</span>\n}\n", styles: [":host{--mat-sys-on-surface: light-dark(#1a1c1e, #e2e7ef);--mat-sys-on-surface-variant: light-dark(#414751, #c1c7d4);--mat-sys-surface-bright: light-dark(#fcfbfd, #36393d);display:flex;flex-direction:column;font:var(--mat-sys-body-medium);letter-spacing:var(--mat-sys-body-medium-tracking);color:var(--mat-sys-on-surface-variant)}.link{position:relative;display:flex;flex-direction:column;flex-grow:1;gap:1rem;padding:1rem;border-radius:var(--mat-sys-corner-medium);color:inherit;text-decoration:none;outline:none}.link:before{content:\"\";position:absolute;inset:0;border-radius:inherit;background-color:var(--mat-sys-on-surface);opacity:0;pointer-events:none}.link:hover:before{opacity:var(--mat-sys-hover-state-layer-opacity)}.link:active:before{opacity:var(--mat-sys-pressed-state-layer-opacity)}.link:focus-visible{outline:2px solid var(--mat-sys-on-surface);outline-offset:-2px}:host(.hra-clickable-card-appearance-outlined) .link{background-color:var(--mat-sys-surface-bright);border:1px solid var(--mat-sys-outline-variant)}:host(.hra-clickable-card-appearance-elevated) .link{background-color:var(--mat-sys-surface-container-low);box-shadow:var(--mat-sys-level1)}:host(.hra-clickable-card-appearance-filled) .link{background-color:var(--mat-sys-surface-container-highest)}.media:empty,.free-content:empty{display:none}.media:has(img){overflow:hidden;border-radius:var(--mat-sys-corner-small)}.media ::ng-deep img{display:block}@media(prefers-reduced-motion:no-preference){.media ::ng-deep img{transition:transform .2s cubic-bezier(.2,0,0,1)}.link:hover .media ::ng-deep img,.link:focus-visible .media ::ng-deep img{transform:scale(1.05)}}.content{display:flex;flex-direction:column;flex-grow:1;gap:.5rem}.eyebrow{font:var(--mat-sys-body-small);letter-spacing:var(--mat-sys-body-small-tracking);font-weight:600;text-transform:uppercase;color:var(--mat-sys-on-primary-container)}.label{font:var(--mat-sys-title-small);letter-spacing:var(--mat-sys-title-small-tracking);font-family:var(--mat-sys-body-large-font);color:var(--mat-sys-on-surface)}.description{margin:0}.trailing-icon{align-self:flex-end;color:var(--mat-sys-on-surface-variant)}@media(prefers-reduced-motion:no-preference){.trailing-icon{transition:transform .2s cubic-bezier(.2,0,0,1)}.link:hover .trailing-icon,.link:focus-visible .trailing-icon{transform:translate(.25rem)}}\n"] }]
        }], propDecorators: { appearance: [{ type: i0.Input, args: [{ isSignal: true, alias: "appearance", required: false }] }], eyebrow: [{ type: i0.Input, args: [{ isSignal: true, alias: "eyebrow", required: false }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], description: [{ type: i0.Input, args: [{ isSignal: true, alias: "description", required: false }] }], link: [{ type: i0.Input, args: [{ isSignal: true, alias: "link", required: true }] }], external: [{ type: i0.Input, args: [{ isSignal: true, alias: "external", required: false }] }], trailingIcon: [{ type: i0.Input, args: [{ isSignal: true, alias: "trailingIcon", required: false }] }], level: [{ type: i0.Input, args: [{ isSignal: true, alias: "level", required: false }] }] } });

/** Schema for clickable card appearances */
const ClickableCardAppearanceSchema = z
    .enum(['outlined', 'elevated', 'filled'])
    .meta({ id: 'ClickableCardAppearance' });
/** Schema for content template clickable card data */
const ClickableCardSchema = ContentTemplateSchema.extend({
    component: z.literal('ClickableCard'),
    appearance: ClickableCardAppearanceSchema.optional(),
    media: ProjectedContentTemplateSchema.optional(),
    eyebrow: z.string().optional(),
    label: z.string(),
    description: z.string().optional(),
    link: z.string(),
    external: z.boolean().optional(),
    trailingIcon: z.string().optional(),
    level: z.number().int().min(1).max(6).optional(),
    content: ProjectedContentTemplateSchema.optional(),
}).meta({ id: 'ClickableCard' });

/** Content template definition for the clickable card */
const ClickableCardDef = {
    component: ClickableCardComponent,
    spec: ClickableCardSchema,
    projectedProperties: {
        '[hraClickableCardMedia]': 'media',
        '*': 'content',
    },
};

/**
 * Generated bundle index. Do not edit.
 */

export { ClickableCardAppearanceSchema, ClickableCardComponent, ClickableCardDef, ClickableCardSchema };
//# sourceMappingURL=hra-ui-design-system-cards-clickable-card.mjs.map
