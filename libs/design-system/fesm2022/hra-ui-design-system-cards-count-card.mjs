import * as i0 from '@angular/core';
import { input, inject, viewChild, linkedSignal, effect, ChangeDetectionStrategy, Component } from '@angular/core';
import { WINDOW, HraCommonModule } from '@hra-ui/common';
import * as i1 from '@hra-ui/design-system/icons';
import { IconsModule } from '@hra-ui/design-system/icons';
import * as i2 from '@angular/common';

/**
 * Component representing a count card.
 * Displays a count, a label, and an icon.
 */
class CountCardComponent {
    /** Count */
    count = input.required(...(ngDevMode ? [{ debugName: "count" }] : /* istanbul ignore next */ []));
    /** Show suffix for the count */
    suffix = input(...(ngDevMode ? [undefined, { debugName: "suffix" }] : /* istanbul ignore next */ []));
    /** Label text*/
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
    /** Icon */
    icon = input.required(...(ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []));
    /** Whether the user prefers reduced motion */
    reducedMotion = inject(WINDOW)?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    /** Animated count, rendered by the defer block once the count is in view */
    animatedCount = viewChild('animatedCount', ...(ngDevMode ? [{ debugName: "animatedCount" }] : /* istanbul ignore next */ []));
    /** Number currently displayed in count */
    currentCount = linkedSignal(() => (this.reducedMotion ? this.count() : 0), ...(ngDevMode ? [{ debugName: "currentCount" }] : /* istanbul ignore next */ []));
    /**
     * Constructor that initializes the count card component.
     * Starts the count up animation once the count is in view.
     */
    constructor() {
        effect((onCleanup) => {
            if (this.animatedCount() && !this.reducedMotion) {
                const cleanup = this.startCountUp(this.count(), 100);
                onCleanup(cleanup);
            }
        });
    }
    /**
     *  Starts the count up animation.
     *  @param target The target count to reach.
     *  @param numSteps The number of steps in the animation.
     */
    startCountUp(target, numSteps) {
        let animationFrameId;
        const step = Math.ceil(target / numSteps);
        const updateCounter = () => {
            this.currentCount.update((count) => Math.min(count + step, target));
            if (this.currentCount() < target) {
                animationFrameId = requestAnimationFrame(updateCounter);
            }
        };
        this.currentCount.set(0);
        animationFrameId = requestAnimationFrame(updateCounter);
        return () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CountCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: CountCardComponent, isStandalone: true, selector: "hra-count-card", inputs: { count: { classPropertyName: "count", publicName: "count", isSignal: true, isRequired: true, transformFunction: null }, suffix: { classPropertyName: "suffix", publicName: "suffix", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, icon: { classPropertyName: "icon", publicName: "icon", isSignal: true, isRequired: true, transformFunction: null } }, viewQueries: [{ propertyName: "animatedCount", first: true, predicate: ["animatedCount"], descendants: true, isSignal: true }], ngImport: i0, template: "<hra-icon class=\"logo\" [svgIcon]=\"icon()\" />\n<div class=\"count-card-content\">\n  <div class=\"count\">\n    @defer (on viewport({ threshold: 0.5 }); when reducedMotion) {\n      <span aria-hidden=\"true\" #animatedCount>{{ currentCount() | number }}{{ suffix() }}</span>\n    } @placeholder {\n      <span aria-hidden=\"true\">0{{ suffix() }}</span>\n    }\n    <span class=\"cdk-visually-hidden\">{{ count() | number }}{{ suffix() }}</span>\n  </div>\n  <p class=\"label-text\">{{ label() }}</p>\n</div>\n", styles: [":host{display:flex;flex-direction:column;align-items:center;padding:1rem 0;width:9rem;gap:1rem}:host .logo{width:3rem;height:3rem;background-color:var(--mat-sys-on-secondary-fixed)}:host .count-card-content{display:flex;flex-direction:column;align-items:center}:host .count{display:flex;font:var(--mat-sys-headline-small);letter-spacing:var(--mat-sys-headline-small-tracking);color:var(--mat-sys-secondary);font-variant-numeric:tabular-nums}:host .label-text{margin:0;font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking);color:var(--mat-sys-primary);text-align:center;text-wrap:balance}.cdk-visually-hidden{border:0;clip:rect(0 0 0 0);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;width:1px;white-space:nowrap;outline:0;-webkit-appearance:none;-moz-appearance:none;left:0}[dir=rtl] .cdk-visually-hidden{left:auto;right:0}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }, { kind: "ngmodule", type: IconsModule }, { kind: "component", type: i1.IconComponent, selector: "hra-icon", inputs: ["icon", "svgIcon", "fontIcon", "fontSet", "inline"] }, { kind: "pipe", type: i2.DecimalPipe, name: "number" }], changeDetection: i0.ChangeDetectionStrategy.OnPush, deferBlockDependencies: [() => [i2.DecimalPipe]] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CountCardComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-count-card', imports: [HraCommonModule, IconsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<hra-icon class=\"logo\" [svgIcon]=\"icon()\" />\n<div class=\"count-card-content\">\n  <div class=\"count\">\n    @defer (on viewport({ threshold: 0.5 }); when reducedMotion) {\n      <span aria-hidden=\"true\" #animatedCount>{{ currentCount() | number }}{{ suffix() }}</span>\n    } @placeholder {\n      <span aria-hidden=\"true\">0{{ suffix() }}</span>\n    }\n    <span class=\"cdk-visually-hidden\">{{ count() | number }}{{ suffix() }}</span>\n  </div>\n  <p class=\"label-text\">{{ label() }}</p>\n</div>\n", styles: [":host{display:flex;flex-direction:column;align-items:center;padding:1rem 0;width:9rem;gap:1rem}:host .logo{width:3rem;height:3rem;background-color:var(--mat-sys-on-secondary-fixed)}:host .count-card-content{display:flex;flex-direction:column;align-items:center}:host .count{display:flex;font:var(--mat-sys-headline-small);letter-spacing:var(--mat-sys-headline-small-tracking);color:var(--mat-sys-secondary);font-variant-numeric:tabular-nums}:host .label-text{margin:0;font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking);color:var(--mat-sys-primary);text-align:center;text-wrap:balance}.cdk-visually-hidden{border:0;clip:rect(0 0 0 0);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;width:1px;white-space:nowrap;outline:0;-webkit-appearance:none;-moz-appearance:none;left:0}[dir=rtl] .cdk-visually-hidden{left:auto;right:0}\n"] }]
        }], ctorParameters: () => [], propDecorators: { count: [{ type: i0.Input, args: [{ isSignal: true, alias: "count", required: true }] }], suffix: [{ type: i0.Input, args: [{ isSignal: true, alias: "suffix", required: false }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: true }] }], animatedCount: [{ type: i0.ViewChild, args: ['animatedCount', { isSignal: true }] }] } });

/**
 * Generated bundle index. Do not edit.
 */

export { CountCardComponent };
//# sourceMappingURL=hra-ui-design-system-cards-count-card.mjs.map
