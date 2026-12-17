import * as i0 from '@angular/core';
import { input, viewChild, ChangeDetectionStrategy, Component, computed, inject, CUSTOM_ELEMENTS_SCHEMA, model, effect } from '@angular/core';
import * as i5$1 from '@angular/forms';
import { FormsModule } from '@angular/forms';
import * as i3 from '@angular/material/divider';
import { MatDividerModule } from '@angular/material/divider';
import * as i2 from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon';
import * as i4 from '@angular/material/menu';
import { MatMenu, MatMenuModule } from '@angular/material/menu';
import * as i8 from '@angular/material/select';
import { MatSelectModule } from '@angular/material/select';
import { HraCommonModule } from '@hra-ui/common';
import { ButtonsModule } from '@hra-ui/design-system/buttons';
import { ExpansionPanelModule } from '@hra-ui/design-system/expansion-panel';
import * as i6$1 from '@hra-ui/design-system/icons';
import { IconsModule } from '@hra-ui/design-system/icons';
import { PlainTooltipDirective } from '@hra-ui/design-system/tooltips/plain-tooltip';
import * as i7 from '@angular/material/dialog';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import '@google/model-viewer';
import * as i1 from '@hra-ui/common/analytics';
import * as i1$1 from '@angular/common';
import * as i5 from '@angular/material/button';
import * as i6 from '@hra-ui/design-system/buttons/icon-button';
import { ContentTemplateSchema } from '@hra-ui/cdk/content-template';
import * as z from 'zod';

/**
 * Menu to be used to download images and data in an individual viewer card
 */
class CardMenuComponent {
    /** Viewer card data */
    card = input.required(...(ngDevMode ? [{ debugName: "card" }] : /* istanbul ignore next */ []));
    /** Reference to menu component */
    menu = viewChild.required('menu', { read: MatMenu });
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CardMenuComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: CardMenuComponent, isStandalone: true, selector: "hra-card-menu", inputs: { card: { classPropertyName: "card", publicName: "card", isSignal: true, isRequired: true, transformFunction: null } }, viewQueries: [{ propertyName: "menu", first: true, predicate: ["menu"], descendants: true, read: MatMenu, isSignal: true }], ngImport: i0, template: "<mat-menu #menu=\"matMenu\">\n  <button mat-menu-item hraFeature=\"download-submenu\" hraClickEvent [matMenuTriggerFor]=\"submenu\">\n    <mat-icon fontIcon=\"download\" />\n    Downloads\n    <mat-icon class=\"expand-arrow\" fontIcon=\"arrow_right\" />\n  </button>\n\n  <mat-divider class=\"menu-divider\" />\n\n  <a\n    mat-menu-item\n    hraFeature=\"source-data\"\n    hraClickEvent\n    target=\"_blank\"\n    rel=\"noopener noreferrer\"\n    [attr.href]=\"card().sourceDataUrl\"\n  >\n    <mat-icon class=\"reset icon\" fontIcon=\"database\" />\n    View source data\n  </a>\n</mat-menu>\n\n<mat-menu class=\"hra-data-viewer-download-menu\" hraFeature=\"download\" #submenu=\"matMenu\">\n  @for (file of card().files; track file) {\n    <a mat-menu-item hraClickEvent download [attr.href]=\"file.url\">\n      <mat-icon fontIcon=\"download\" />\n      {{ file.label }}\n    </a>\n  }\n\n  @if (card().files.length > 0) {\n    <mat-divider class=\"menu-divider\" />\n  }\n\n  <a mat-menu-item hraClickEvent class=\"download-csv\" download [attr.href]=\"card().crosswalkUrl\">\n    <mat-icon fontIcon=\"download\" />\n    <div class=\"container\">\n      <span class=\"label\">CSV-Crosswalk</span>\n      <span class=\"description\">A CSV file connecting digital objects to ontology terms in ASCT+B Tables.</span>\n    </div>\n  </a>\n</mat-menu>\n", styles: [":host{display:block}::ng-deep .hra-data-viewer-download-menu .container{display:flex;flex-direction:column;gap:.125rem}::ng-deep .hra-data-viewer-download-menu .container .label{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking)}::ng-deep .hra-data-viewer-download-menu .container .description{font:var(--mat-sys-label-small);letter-spacing:var(--mat-sys-label-small-tracking)}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }, { kind: "directive", type: i1.ClickEventDirective, selector: "[hraClickEvent]", inputs: ["hraClickEvent", "hraClickEventTriggerOn", "hraClickEventDisabled"], exportAs: ["hraClickEvent"] }, { kind: "directive", type: i1.FeatureDirective, selector: "[hraFeature]", inputs: ["hraFeature"] }, { kind: "ngmodule", type: ButtonsModule }, { kind: "component", type: i2.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "ngmodule", type: MatDividerModule }, { kind: "component", type: i3.MatDivider, selector: "mat-divider", inputs: ["vertical", "inset"] }, { kind: "ngmodule", type: MatIconModule }, { kind: "ngmodule", type: MatMenuModule }, { kind: "component", type: i4.MatMenu, selector: "mat-menu", inputs: ["backdropClass", "aria-label", "aria-labelledby", "aria-describedby", "xPosition", "yPosition", "overlapTrigger", "hasBackdrop", "class", "classList"], outputs: ["closed", "close"], exportAs: ["matMenu"] }, { kind: "component", type: i4.MatMenuItem, selector: "[mat-menu-item]", inputs: ["role", "disabled", "disableRipple"], exportAs: ["matMenuItem"] }, { kind: "directive", type: i4.MatMenuTrigger, selector: "[mat-menu-trigger-for], [matMenuTriggerFor]", inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"], outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"], exportAs: ["matMenuTrigger"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: CardMenuComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-card-menu', imports: [HraCommonModule, ButtonsModule, MatDividerModule, MatIconModule, MatMenuModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<mat-menu #menu=\"matMenu\">\n  <button mat-menu-item hraFeature=\"download-submenu\" hraClickEvent [matMenuTriggerFor]=\"submenu\">\n    <mat-icon fontIcon=\"download\" />\n    Downloads\n    <mat-icon class=\"expand-arrow\" fontIcon=\"arrow_right\" />\n  </button>\n\n  <mat-divider class=\"menu-divider\" />\n\n  <a\n    mat-menu-item\n    hraFeature=\"source-data\"\n    hraClickEvent\n    target=\"_blank\"\n    rel=\"noopener noreferrer\"\n    [attr.href]=\"card().sourceDataUrl\"\n  >\n    <mat-icon class=\"reset icon\" fontIcon=\"database\" />\n    View source data\n  </a>\n</mat-menu>\n\n<mat-menu class=\"hra-data-viewer-download-menu\" hraFeature=\"download\" #submenu=\"matMenu\">\n  @for (file of card().files; track file) {\n    <a mat-menu-item hraClickEvent download [attr.href]=\"file.url\">\n      <mat-icon fontIcon=\"download\" />\n      {{ file.label }}\n    </a>\n  }\n\n  @if (card().files.length > 0) {\n    <mat-divider class=\"menu-divider\" />\n  }\n\n  <a mat-menu-item hraClickEvent class=\"download-csv\" download [attr.href]=\"card().crosswalkUrl\">\n    <mat-icon fontIcon=\"download\" />\n    <div class=\"container\">\n      <span class=\"label\">CSV-Crosswalk</span>\n      <span class=\"description\">A CSV file connecting digital objects to ontology terms in ASCT+B Tables.</span>\n    </div>\n  </a>\n</mat-menu>\n", styles: [":host{display:block}::ng-deep .hra-data-viewer-download-menu .container{display:flex;flex-direction:column;gap:.125rem}::ng-deep .hra-data-viewer-download-menu .container .label{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking)}::ng-deep .hra-data-viewer-download-menu .container .description{font:var(--mat-sys-label-small);letter-spacing:var(--mat-sys-label-small-tracking)}\n"] }]
        }], propDecorators: { card: [{ type: i0.Input, args: [{ isSignal: true, alias: "card", required: true }] }], menu: [{ type: i0.ViewChild, args: ['menu', { ...{ read: MatMenu }, isSignal: true }] }] } });

/**
 * This is a responsive component used in digital object viewer components. This card design was inspired by YouTube's Thumbnail component.
 */
class ViewerCardComponent {
    /** Data viewer variant the card belongs to */
    variant = input.required(...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    /** Viewer card data */
    viewerCardData = input.required(...(ngDevMode ? [{ debugName: "viewerCardData" }] : /* istanbul ignore next */ []));
    /** Alt text for the image/model */
    alt = computed(() => {
        const data = this.viewerCardData();
        return data.alt ?? `${this.variant() === 'ftu' ? 'Image' : 'Model'} of "${data.label}"`;
    }, ...(ngDevMode ? [{ debugName: "alt" }] : /* istanbul ignore next */ []));
    /** Mat dialog service */
    dialog = inject(MatDialog);
    /** Reference to the fullscreen modal */
    fullscreenRef = undefined;
    /** Opens a full screen modal for a FTU illustration */
    openImageViewer(content) {
        if (!this.fullscreenRef) {
            this.fullscreenRef = this.dialog.open(content, {
                panelClass: 'viewer-card-modal',
                height: '100%',
                width: '100%',
                maxHeight: '100%',
                maxWidth: '100%',
                autoFocus: '.close',
                enterAnimationDuration: 200,
                exitAnimationDuration: 200,
            });
            this.fullscreenRef.afterClosed().subscribe(() => {
                this.fullscreenRef = undefined;
            });
        }
    }
    /** Closes the full screen modal */
    close() {
        this.fullscreenRef?.close();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: ViewerCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: ViewerCardComponent, isStandalone: true, selector: "hra-viewer-card", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: true, transformFunction: null }, viewerCardData: { classPropertyName: "viewerCardData", publicName: "viewerCardData", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: "@if (variant() === 'ftu') {\n  <button\n    mat-button\n    class=\"image-button\"\n    hraFeature=\"image\"\n    hraClickEvent\n    disableRipple\n    (click)=\"openImageViewer(fullscreen)\"\n  >\n    <img class=\"viewer-image\" [attr.src]=\"viewerCardData().fileUrl\" [attr.alt]=\"alt()\" />\n  </button>\n} @else {\n  <model-viewer\n    class=\"model-viewer\"\n    hraFeature=\"model\"\n    shadow-intensity=\"1\"\n    camera-controls\n    auto-rotate\n    [attr.src]=\"viewerCardData().fileUrl\"\n    [attr.alt]=\"alt()\"\n  />\n}\n\n<ng-container [ngTemplateOutlet]=\"objectMenu\" />\n\n<ng-template #fullscreen>\n  <div class=\"dialog-container\" hraFeature=\"fullscreen\">\n    <div class=\"dialog-header\">\n      <ng-container [ngTemplateOutlet]=\"objectMenu\" />\n      <div class=\"filler\"></div>\n      <button\n        mat-icon-button\n        matDialogClose\n        hraFeature=\"close\"\n        hraClickEvent\n        class=\"close\"\n        alt=\"Close fullscreen image viewer\"\n      >\n        <mat-icon fontIcon=\"clear\" />\n      </button>\n    </div>\n    <div class=\"img-container\">\n      <img class=\"dialog-image\" [attr.src]=\"viewerCardData().fullscreenUrl\" [attr.alt]=\"alt()\" />\n    </div>\n  </div>\n</ng-template>\n\n<ng-template #objectMenu>\n  <div class=\"object-menu\" hraFeature=\"menu\">\n    <span class=\"tagline\">{{ viewerCardData().label }}</span>\n    <button\n      mat-icon-button\n      hraClickEvent\n      hraIconButtonSize=\"large\"\n      aria-label=\"Open the card's menu\"\n      hraPlainTooltip=\"More\"\n      [matMenuTriggerFor]=\"cardMenu.menu()\"\n    >\n      <mat-icon fontIcon=\"more_vert\" />\n    </button>\n    <hra-card-menu [card]=\"viewerCardData()\" #cardMenu />\n  </div>\n</ng-template>\n", styles: [":host{display:block;border-radius:.5rem;box-shadow:1px 3px 6px rgb(from var(--mat-sys-shadow) r g b/24%);margin-bottom:.5rem;aspect-ratio:100/58;align-content:center}:host .image-button{width:calc(100% - 1rem);margin:0 .5rem;--mat-button-text-container-height: calc(100% - 3.5rem) ;--mat-button-text-touch-target-size: calc(100% - 3.5rem) ;--mat-button-text-horizontal-padding: .5rem;--mat-button-text-hover-state-layer-opacity: 0;--mat-button-text-focus-state-layer-opacity: 0;--mat-button-text-pressed-state-layer-opacity: 0}:host .image-button ::ng-deep .mdc-button__label{height:100%}:host .image-button:focus-visible{outline-color:var(--mat-sys-secondary)}:host .image-button .viewer-image{cursor:pointer;width:100%;height:calc(100% - .25rem);margin:.125rem 0;object-fit:contain}:host .model-viewer{height:calc(100% - 3.5rem);width:100%;object-fit:contain;padding:.5rem}:host .object-menu{display:flex;align-items:center;padding:0 .5rem;height:2.5rem}:host .object-menu .tagline{font:var(--mat-sys-label-large);letter-spacing:var(--mat-sys-label-large-tracking);flex-grow:1;margin:.5rem .75rem}::ng-deep .viewer-card-modal{font:var(--mat-sys-title-large);letter-spacing:var(--mat-sys-title-large-tracking);--mat-dialog-container-shape: 0}::ng-deep .viewer-card-modal .dialog-container{display:flex;height:100%;padding:1.5rem;flex-direction:column}::ng-deep .viewer-card-modal .dialog-header{display:flex;width:100%;align-items:center;justify-content:space-between}::ng-deep .viewer-card-modal .img-container{display:flex;height:calc(100% - 2.5rem);flex-grow:1;align-items:center;justify-content:center}::ng-deep .viewer-card-modal .dialog-image{height:100%;width:100%}::ng-deep .viewer-card-modal .object-menu{display:flex;align-items:center;padding:0 .5rem;height:2.5rem}::ng-deep .viewer-card-modal .object-menu .tagline{font:var(--mat-sys-label-large);letter-spacing:var(--mat-sys-label-large-tracking);flex-grow:1;margin:.5rem .75rem}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }, { kind: "directive", type: i1$1.NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }, { kind: "directive", type: i1.ClickEventDirective, selector: "[hraClickEvent]", inputs: ["hraClickEvent", "hraClickEventTriggerOn", "hraClickEventDisabled"], exportAs: ["hraClickEvent"] }, { kind: "directive", type: i1.FeatureDirective, selector: "[hraFeature]", inputs: ["hraFeature"] }, { kind: "ngmodule", type: MatDividerModule }, { kind: "ngmodule", type: MatIconModule }, { kind: "component", type: i2.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "ngmodule", type: MatMenuModule }, { kind: "directive", type: i4.MatMenuTrigger, selector: "[mat-menu-trigger-for], [matMenuTriggerFor]", inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"], outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"], exportAs: ["matMenuTrigger"] }, { kind: "ngmodule", type: ButtonsModule }, { kind: "component", type: i5.MatButton, selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ", inputs: ["matButton"], exportAs: ["matButton", "matAnchor"] }, { kind: "component", type: i5.MatIconButton, selector: "button[mat-icon-button], a[mat-icon-button], button[matIconButton], a[matIconButton]", exportAs: ["matButton", "matAnchor"] }, { kind: "directive", type: i6.IconButtonSizeDirective, selector: "[hraIconButtonSize]", inputs: ["hraIconButtonSize"] }, { kind: "component", type: CardMenuComponent, selector: "hra-card-menu", inputs: ["card"] }, { kind: "directive", type: PlainTooltipDirective, selector: "[hraPlainTooltip]", inputs: ["hraPlainTooltipSize"] }, { kind: "ngmodule", type: MatDialogModule }, { kind: "directive", type: i7.MatDialogClose, selector: "[mat-dialog-close], [matDialogClose]", inputs: ["aria-label", "type", "mat-dialog-close", "matDialogClose"], exportAs: ["matDialogClose"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: ViewerCardComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-viewer-card', imports: [
                        HraCommonModule,
                        MatDividerModule,
                        MatIconModule,
                        MatMenuModule,
                        ButtonsModule,
                        CardMenuComponent,
                        PlainTooltipDirective,
                        MatDialogModule,
                    ], changeDetection: ChangeDetectionStrategy.OnPush, schemas: [CUSTOM_ELEMENTS_SCHEMA], template: "@if (variant() === 'ftu') {\n  <button\n    mat-button\n    class=\"image-button\"\n    hraFeature=\"image\"\n    hraClickEvent\n    disableRipple\n    (click)=\"openImageViewer(fullscreen)\"\n  >\n    <img class=\"viewer-image\" [attr.src]=\"viewerCardData().fileUrl\" [attr.alt]=\"alt()\" />\n  </button>\n} @else {\n  <model-viewer\n    class=\"model-viewer\"\n    hraFeature=\"model\"\n    shadow-intensity=\"1\"\n    camera-controls\n    auto-rotate\n    [attr.src]=\"viewerCardData().fileUrl\"\n    [attr.alt]=\"alt()\"\n  />\n}\n\n<ng-container [ngTemplateOutlet]=\"objectMenu\" />\n\n<ng-template #fullscreen>\n  <div class=\"dialog-container\" hraFeature=\"fullscreen\">\n    <div class=\"dialog-header\">\n      <ng-container [ngTemplateOutlet]=\"objectMenu\" />\n      <div class=\"filler\"></div>\n      <button\n        mat-icon-button\n        matDialogClose\n        hraFeature=\"close\"\n        hraClickEvent\n        class=\"close\"\n        alt=\"Close fullscreen image viewer\"\n      >\n        <mat-icon fontIcon=\"clear\" />\n      </button>\n    </div>\n    <div class=\"img-container\">\n      <img class=\"dialog-image\" [attr.src]=\"viewerCardData().fullscreenUrl\" [attr.alt]=\"alt()\" />\n    </div>\n  </div>\n</ng-template>\n\n<ng-template #objectMenu>\n  <div class=\"object-menu\" hraFeature=\"menu\">\n    <span class=\"tagline\">{{ viewerCardData().label }}</span>\n    <button\n      mat-icon-button\n      hraClickEvent\n      hraIconButtonSize=\"large\"\n      aria-label=\"Open the card's menu\"\n      hraPlainTooltip=\"More\"\n      [matMenuTriggerFor]=\"cardMenu.menu()\"\n    >\n      <mat-icon fontIcon=\"more_vert\" />\n    </button>\n    <hra-card-menu [card]=\"viewerCardData()\" #cardMenu />\n  </div>\n</ng-template>\n", styles: [":host{display:block;border-radius:.5rem;box-shadow:1px 3px 6px rgb(from var(--mat-sys-shadow) r g b/24%);margin-bottom:.5rem;aspect-ratio:100/58;align-content:center}:host .image-button{width:calc(100% - 1rem);margin:0 .5rem;--mat-button-text-container-height: calc(100% - 3.5rem) ;--mat-button-text-touch-target-size: calc(100% - 3.5rem) ;--mat-button-text-horizontal-padding: .5rem;--mat-button-text-hover-state-layer-opacity: 0;--mat-button-text-focus-state-layer-opacity: 0;--mat-button-text-pressed-state-layer-opacity: 0}:host .image-button ::ng-deep .mdc-button__label{height:100%}:host .image-button:focus-visible{outline-color:var(--mat-sys-secondary)}:host .image-button .viewer-image{cursor:pointer;width:100%;height:calc(100% - .25rem);margin:.125rem 0;object-fit:contain}:host .model-viewer{height:calc(100% - 3.5rem);width:100%;object-fit:contain;padding:.5rem}:host .object-menu{display:flex;align-items:center;padding:0 .5rem;height:2.5rem}:host .object-menu .tagline{font:var(--mat-sys-label-large);letter-spacing:var(--mat-sys-label-large-tracking);flex-grow:1;margin:.5rem .75rem}::ng-deep .viewer-card-modal{font:var(--mat-sys-title-large);letter-spacing:var(--mat-sys-title-large-tracking);--mat-dialog-container-shape: 0}::ng-deep .viewer-card-modal .dialog-container{display:flex;height:100%;padding:1.5rem;flex-direction:column}::ng-deep .viewer-card-modal .dialog-header{display:flex;width:100%;align-items:center;justify-content:space-between}::ng-deep .viewer-card-modal .img-container{display:flex;height:calc(100% - 2.5rem);flex-grow:1;align-items:center;justify-content:center}::ng-deep .viewer-card-modal .dialog-image{height:100%;width:100%}::ng-deep .viewer-card-modal .object-menu{display:flex;align-items:center;padding:0 .5rem;height:2.5rem}::ng-deep .viewer-card-modal .object-menu .tagline{font:var(--mat-sys-label-large);letter-spacing:var(--mat-sys-label-large-tracking);flex-grow:1;margin:.5rem .75rem}\n"] }]
        }], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: true }] }], viewerCardData: [{ type: i0.Input, args: [{ isSignal: true, alias: "viewerCardData", required: true }] }] } });

/**
 * Menu to be used to access/download data in the data viewer header
 */
class ViewerMenuComponent {
    /** Link to the HRA Organ Icons GitHub repository */
    githubIconsUrl = input.required(...(ngDevMode ? [{ debugName: "githubIconsUrl" }] : /* istanbul ignore next */ []));
    /** Current selected release version */
    currentVersion = input.required(...(ngDevMode ? [{ debugName: "currentVersion" }] : /* istanbul ignore next */ []));
    /** Reference to menu component */
    menu = viewChild.required('menu', { read: MatMenu });
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: ViewerMenuComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: ViewerMenuComponent, isStandalone: true, selector: "hra-viewer-menu", inputs: { githubIconsUrl: { classPropertyName: "githubIconsUrl", publicName: "githubIconsUrl", isSignal: true, isRequired: true, transformFunction: null }, currentVersion: { classPropertyName: "currentVersion", publicName: "currentVersion", isSignal: true, isRequired: true, transformFunction: null } }, viewQueries: [{ propertyName: "menu", first: true, predicate: ["menu"], descendants: true, read: MatMenu, isSignal: true }], ngImport: i0, template: "<mat-menu #menu=\"matMenu\">\n  <button mat-menu-item hraFeature=\"download-submenu\" hraClickEvent [matMenuTriggerFor]=\"submenu\">\n    <mat-icon fontIcon=\"download\" />\n    Downloads\n    <mat-icon class=\"expand-arrow\" fontIcon=\"arrow_right\" />\n  </button>\n  <mat-divider class=\"menu-divider\" />\n  <a\n    mat-menu-item\n    hraFeature=\"github-icons\"\n    hraClickEvent\n    target=\"_blank\"\n    rel=\"noopener noreferrer\"\n    [attr.href]=\"githubIconsUrl()\"\n  >\n    <mat-icon svgIcon=\"social:github\" />\n    Get organ icons on GitHub\n  </a>\n</mat-menu>\n\n<mat-menu class=\"hra-data-viewer-download-menu\" hraFeature=\"download\" #submenu=\"matMenu\">\n  @if (currentVersion().extractionsSitesUrl) {\n    <a\n      mat-menu-item\n      hraClickEvent\n      target=\"_blank\"\n      rel=\"noopener noreferrer\"\n      [attr.href]=\"currentVersion().extractionsSitesUrl\"\n    >\n      <mat-icon fontIcon=\"download\" />\n      GLB - Extraction sites\n    </a>\n  }\n  @if (currentVersion().referenceOrgansUrl) {\n    <a\n      mat-menu-item\n      hraClickEvent\n      target=\"_blank\"\n      rel=\"noopener noreferrer\"\n      [attr.href]=\"currentVersion().referenceOrgansUrl\"\n    >\n      <mat-icon fontIcon=\"download\" />\n      GLB - Reference organs\n    </a>\n  }\n  @if (currentVersion().extractionsSitesUrl || currentVersion().referenceOrgansUrl) {\n    <mat-divider class=\"menu-divider\" />\n  }\n  @if (currentVersion().crosswalkUrl) {\n    <a mat-menu-item hraClickEvent class=\"csv-button\" download [attr.href]=\"currentVersion().crosswalkUrl\">\n      <mat-icon fontIcon=\"download\" />\n      <div class=\"container\">\n        <span class=\"label\">CSV-Crosswalk</span>\n        <span class=\"description\"> A CSV file connecting digital objects to ontology terms in ASCT+B Tables. </span>\n      </div>\n    </a>\n  }\n</mat-menu>\n", styles: [":host{display:block}::ng-deep .hra-data-viewer-download-menu .container{display:flex;flex-direction:column;gap:.125rem}::ng-deep .hra-data-viewer-download-menu .container .label{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking)}::ng-deep .hra-data-viewer-download-menu .container .description{font:var(--mat-sys-label-small);letter-spacing:var(--mat-sys-label-small-tracking)}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }, { kind: "directive", type: i1.ClickEventDirective, selector: "[hraClickEvent]", inputs: ["hraClickEvent", "hraClickEventTriggerOn", "hraClickEventDisabled"], exportAs: ["hraClickEvent"] }, { kind: "directive", type: i1.FeatureDirective, selector: "[hraFeature]", inputs: ["hraFeature"] }, { kind: "ngmodule", type: ButtonsModule }, { kind: "component", type: i2.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "ngmodule", type: MatDividerModule }, { kind: "component", type: i3.MatDivider, selector: "mat-divider", inputs: ["vertical", "inset"] }, { kind: "ngmodule", type: MatIconModule }, { kind: "ngmodule", type: MatMenuModule }, { kind: "component", type: i4.MatMenu, selector: "mat-menu", inputs: ["backdropClass", "aria-label", "aria-labelledby", "aria-describedby", "xPosition", "yPosition", "overlapTrigger", "hasBackdrop", "class", "classList"], outputs: ["closed", "close"], exportAs: ["matMenu"] }, { kind: "component", type: i4.MatMenuItem, selector: "[mat-menu-item]", inputs: ["role", "disabled", "disableRipple"], exportAs: ["matMenuItem"] }, { kind: "directive", type: i4.MatMenuTrigger, selector: "[mat-menu-trigger-for], [matMenuTriggerFor]", inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"], outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"], exportAs: ["matMenuTrigger"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: ViewerMenuComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-viewer-menu', imports: [HraCommonModule, ButtonsModule, MatDividerModule, MatIconModule, MatMenuModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<mat-menu #menu=\"matMenu\">\n  <button mat-menu-item hraFeature=\"download-submenu\" hraClickEvent [matMenuTriggerFor]=\"submenu\">\n    <mat-icon fontIcon=\"download\" />\n    Downloads\n    <mat-icon class=\"expand-arrow\" fontIcon=\"arrow_right\" />\n  </button>\n  <mat-divider class=\"menu-divider\" />\n  <a\n    mat-menu-item\n    hraFeature=\"github-icons\"\n    hraClickEvent\n    target=\"_blank\"\n    rel=\"noopener noreferrer\"\n    [attr.href]=\"githubIconsUrl()\"\n  >\n    <mat-icon svgIcon=\"social:github\" />\n    Get organ icons on GitHub\n  </a>\n</mat-menu>\n\n<mat-menu class=\"hra-data-viewer-download-menu\" hraFeature=\"download\" #submenu=\"matMenu\">\n  @if (currentVersion().extractionsSitesUrl) {\n    <a\n      mat-menu-item\n      hraClickEvent\n      target=\"_blank\"\n      rel=\"noopener noreferrer\"\n      [attr.href]=\"currentVersion().extractionsSitesUrl\"\n    >\n      <mat-icon fontIcon=\"download\" />\n      GLB - Extraction sites\n    </a>\n  }\n  @if (currentVersion().referenceOrgansUrl) {\n    <a\n      mat-menu-item\n      hraClickEvent\n      target=\"_blank\"\n      rel=\"noopener noreferrer\"\n      [attr.href]=\"currentVersion().referenceOrgansUrl\"\n    >\n      <mat-icon fontIcon=\"download\" />\n      GLB - Reference organs\n    </a>\n  }\n  @if (currentVersion().extractionsSitesUrl || currentVersion().referenceOrgansUrl) {\n    <mat-divider class=\"menu-divider\" />\n  }\n  @if (currentVersion().crosswalkUrl) {\n    <a mat-menu-item hraClickEvent class=\"csv-button\" download [attr.href]=\"currentVersion().crosswalkUrl\">\n      <mat-icon fontIcon=\"download\" />\n      <div class=\"container\">\n        <span class=\"label\">CSV-Crosswalk</span>\n        <span class=\"description\"> A CSV file connecting digital objects to ontology terms in ASCT+B Tables. </span>\n      </div>\n    </a>\n  }\n</mat-menu>\n", styles: [":host{display:block}::ng-deep .hra-data-viewer-download-menu .container{display:flex;flex-direction:column;gap:.125rem}::ng-deep .hra-data-viewer-download-menu .container .label{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking)}::ng-deep .hra-data-viewer-download-menu .container .description{font:var(--mat-sys-label-small);letter-spacing:var(--mat-sys-label-small-tracking)}\n"] }]
        }], propDecorators: { githubIconsUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "githubIconsUrl", required: true }] }], currentVersion: [{ type: i0.Input, args: [{ isSignal: true, alias: "currentVersion", required: true }] }], menu: [{ type: i0.ViewChild, args: ['menu', { ...{ read: MatMenu }, isSignal: true }] }] } });

/**
 * Data viewer component
 */
class DataViewerComponent {
    /** Release versions to include in the data viewer*/
    releaseVersionData = input.required(...(ngDevMode ? [{ debugName: "releaseVersionData" }] : /* istanbul ignore next */ []));
    /** Data viewer variant */
    variant = input.required(...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    /** Link to the HRA Organ Icons GitHub repository */
    githubIconsUrl = input.required(...(ngDevMode ? [{ debugName: "githubIconsUrl" }] : /* istanbul ignore next */ []));
    /** model signal for the release version */
    releaseVersion = model(...(ngDevMode ? [undefined, { debugName: "releaseVersion" }] : /* istanbul ignore next */ []));
    /** model signal for the organ */
    organ = model(...(ngDevMode ? [undefined, { debugName: "organ" }] : /* istanbul ignore next */ []));
    /** Current selected release version */
    releaseVersion_ = computed(() => {
        const releaseVersion = this.releaseVersion();
        const data = this.releaseVersionData();
        return data.find((item) => item.version === releaseVersion) ?? data[0];
    }, ...(ngDevMode ? [{ debugName: "releaseVersion_" }] : /* istanbul ignore next */ []));
    /** Organs of the current release version, sentence cased and sorted by label */
    organData_ = computed(() => {
        const organData = this.releaseVersion_().organData.map((organ) => ({
            ...organ,
            label: this.sentenceCase(organ.label),
        }));
        return organData.sort((a, b) => a.label.localeCompare(b.label));
    }, ...(ngDevMode ? [{ debugName: "organData_" }] : /* istanbul ignore next */ []));
    /** Current organ selected */
    organ_ = computed(() => {
        const organData = this.organData_();
        const organ = this.organ() ?? organData[0].label;
        return organData.find((item) => item.label === organ) ?? undefined;
    }, ...(ngDevMode ? [{ debugName: "organ_" }] : /* istanbul ignore next */ []));
    /** constructor to set the release version and organ from the model from effect*/
    constructor() {
        effect(() => {
            const releaseVersion = this.releaseVersion_();
            this.releaseVersion.set(releaseVersion.version);
        });
        effect(() => {
            const organ = this.organ_();
            this.organ.set(organ?.label ?? '');
        });
    }
    /**
     * Get a feature name for a card
     *
     * @param card Card data
     * @returns A feature name
     */
    getCardFeatureId(card) {
        const url = card.sourceDataUrl;
        const endIndex = url.lastIndexOf('/');
        const startIndex = url.lastIndexOf('/', endIndex - 1) + 1;
        return url.slice(startIndex, endIndex);
    }
    /**
     * Converts a string to sentence case
     * @param value String to convert
     * @returns String in sentence case
     */
    sentenceCase(value) {
        const processedValue = value.trim().toLowerCase();
        return processedValue.charAt(0).toUpperCase() + processedValue.slice(1);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: DataViewerComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.26", type: DataViewerComponent, isStandalone: true, selector: "hra-data-viewer", inputs: { releaseVersionData: { classPropertyName: "releaseVersionData", publicName: "releaseVersionData", isSignal: true, isRequired: true, transformFunction: null }, variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: true, transformFunction: null }, githubIconsUrl: { classPropertyName: "githubIconsUrl", publicName: "githubIconsUrl", isSignal: true, isRequired: true, transformFunction: null }, releaseVersion: { classPropertyName: "releaseVersion", publicName: "releaseVersion", isSignal: true, isRequired: false, transformFunction: null }, organ: { classPropertyName: "organ", publicName: "organ", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { releaseVersion: "releaseVersionChange", organ: "organChange" }, ngImport: i0, template: "<ng-container hraFeature=\"data-viewer\">\n  <div class=\"header\" hraFeature=\"header\">\n    <div class=\"logos\">\n      @let productIcon = variant() === 'ftu' ? 'product:ftu' : 'product:3d-organ';\n      <hra-icon [svgIcon]=\"productIcon\" />\n      <hra-icon [svgIcon]=\"organ_()?.icon\" />\n    </div>\n    <span class=\"header-label\">\n      @if (variant() === 'ftu') {\n        Functional Tissue Units\n      } @else {\n        3D Reference Objects\n      }\n    </span>\n    <button\n      mat-icon-button\n      hraFeature=\"menu\"\n      hraClickEvent\n      hraIconButtonSize=\"large\"\n      aria-label=\"Open the data viewer's menu\"\n      hraPlainTooltip=\"More\"\n      [matMenuTriggerFor]=\"viewermenu.menu()\"\n    >\n      <mat-icon fontIcon=\"more_vert\" />\n    </button>\n\n    <hra-viewer-menu\n      hraFeature=\"menu\"\n      [currentVersion]=\"releaseVersion_()\"\n      [githubIconsUrl]=\"githubIconsUrl()\"\n      #viewermenu\n    />\n  </div>\n  <div class=\"content\">\n    <div class=\"text-fields\" hraFeature=\"data-selectors\">\n      <mat-form-field class=\"select\" hraFeature=\"release-version\" subscriptSizing=\"dynamic\">\n        <mat-icon matPrefix class=\"search-icon\" fontIcon=\"search\" />\n        <mat-label>Release version</mat-label>\n        <mat-select\n          panelClass=\"options-container\"\n          disableRipple\n          [hraModelChangeEvent]=\"['version']\"\n          [ngModel]=\"releaseVersion_()\"\n          (ngModelChange)=\"releaseVersion.set($event.version)\"\n        >\n          <mat-select-trigger>{{ releaseVersion_().label }}</mat-select-trigger>\n          @for (dataset of releaseVersionData(); track dataset.version) {\n            <mat-option [value]=\"dataset\">\n              <div class=\"release-label\">\n                <span class=\"release-name\">{{ dataset.label }}</span>\n                <span class=\"release-date\">{{ dataset.date }}</span>\n              </div>\n            </mat-option>\n          }\n        </mat-select>\n      </mat-form-field>\n\n      <mat-form-field class=\"select\" hraFeature=\"organ\" subscriptSizing=\"dynamic\">\n        <mat-icon matPrefix class=\"search-icon\" fontIcon=\"search\" />\n        <mat-label>Organ</mat-label>\n        <mat-select\n          class=\"organ-selector\"\n          panelClass=\"options-container\"\n          disableRipple\n          [hraModelChangeEvent]=\"['label']\"\n          [ngModel]=\"organ_()\"\n          (ngModelChange)=\"organ.set($event.label)\"\n        >\n          @for (organ of organData_(); track organ.label) {\n            <mat-option [value]=\"organ\">{{ organ.label }}</mat-option>\n          }\n        </mat-select>\n        @if (organ_() === undefined) {\n          <mat-hint>Please select an organ from this release</mat-hint>\n        }\n      </mat-form-field>\n    </div>\n\n    <div class=\"viewer-cards\" hraFeature=\"cards\">\n      @for (viewerCard of organ_()?.cards; track viewerCard.label) {\n        <hra-viewer-card\n          [hraFeature]=\"getCardFeatureId(viewerCard)\"\n          [variant]=\"variant()\"\n          [viewerCardData]=\"viewerCard\"\n        />\n      }\n    </div>\n  </div>\n</ng-container>\n", styles: [":host{display:block;color:var(--mat-sys-secondary);background-color:var(--mat-sys-on-primary);border-radius:.5rem;border:.0625rem solid var(--mat-sys-outline-variant);overflow:hidden}:host .header,:host .content{padding:1rem}:host .header{font:var(--mat-sys-title-medium);letter-spacing:var(--mat-sys-title-medium-tracking);display:flex;align-items:center;height:4.5rem;background-color:var(--mat-sys-surface-container-low);border-bottom:.0625rem solid var(--mat-sys-outline-variant);gap:1rem}:host .header .header-label{flex-grow:1}:host .logos{display:flex;gap:.25rem}:host .content{display:flex;flex-direction:column;gap:1.5rem}:host .text-fields{display:flex;flex-wrap:wrap;gap:1rem}:host .viewer-cards{display:grid;grid-template-columns:1fr;column-gap:1.5rem;row-gap:1rem}@media(min-width:40rem){:host .viewer-cards{grid-template-columns:1fr 1fr}}:host .select{min-width:15.5rem;height:3rem}:host .select ::ng-deep .mat-mdc-form-field-subscript-wrapper{min-height:1.25rem}:host .select ::ng-deep .mdc-text-field{min-height:3rem}:host .select ::ng-deep .mat-mdc-form-field-flex{min-height:3rem}:host ::ng-deep .mdc-text-field--filled .mdc-floating-label--float-above{transform:translateY(-106%)}:host mat-select-trigger{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking)}.release-label{display:flex;flex-direction:column}.release-label .release-name{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking);--mat-option-label-text-color: var(--mat-sys-secondary)}.release-label .release-date{font:var(--mat-sys-label-small);letter-spacing:var(--mat-sys-label-small-tracking);color:var(--mat-sys-primary)}.mat-mdc-option-active{background-color:rgb(from var(--mat-sys-tertiary) r g b/20%)!important;outline:none!important}.mat-mdc-option-active ::ng-deep .mat-pseudo-checkbox{--mat-pseudo-checkbox-full-selected-checkmark-color: var(--mat-sys-tertiary)}.csv-button{padding:.5rem 1rem}.csv-button .csv-label{display:flex}.csv-button .csv-desc{font:var(--mat-sys-label-small);letter-spacing:var(--mat-sys-label-small-tracking);color:var(--mat-sys-primary)}::ng-deep .mat-mdc-menu-panel{width:15.5rem}\n"], dependencies: [{ kind: "ngmodule", type: HraCommonModule }, { kind: "directive", type: i1.ClickEventDirective, selector: "[hraClickEvent]", inputs: ["hraClickEvent", "hraClickEventTriggerOn", "hraClickEventDisabled"], exportAs: ["hraClickEvent"] }, { kind: "directive", type: i1.FeatureDirective, selector: "[hraFeature]", inputs: ["hraFeature"] }, { kind: "directive", type: i1.ModelChangeEventDirective, selector: "[hraModelChangeEvent]", inputs: ["hraModelChangeEvent", "hraModelChangeEventDisabled"], exportAs: ["hraModelChangeEvent"] }, { kind: "ngmodule", type: ButtonsModule }, { kind: "component", type: i5.MatIconButton, selector: "button[mat-icon-button], a[mat-icon-button], button[matIconButton], a[matIconButton]", exportAs: ["matButton", "matAnchor"] }, { kind: "component", type: i2.MatIcon, selector: "mat-icon", inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"], exportAs: ["matIcon"] }, { kind: "directive", type: i6.IconButtonSizeDirective, selector: "[hraIconButtonSize]", inputs: ["hraIconButtonSize"] }, { kind: "ngmodule", type: ExpansionPanelModule }, { kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i5$1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i5$1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "ngmodule", type: IconsModule }, { kind: "component", type: i6$1.IconComponent, selector: "hra-icon", inputs: ["icon", "svgIcon", "fontIcon", "fontSet", "inline"] }, { kind: "ngmodule", type: MatDividerModule }, { kind: "ngmodule", type: MatIconModule }, { kind: "ngmodule", type: MatMenuModule }, { kind: "directive", type: i4.MatMenuTrigger, selector: "[mat-menu-trigger-for], [matMenuTriggerFor]", inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"], outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"], exportAs: ["matMenuTrigger"] }, { kind: "ngmodule", type: MatSelectModule }, { kind: "component", type: i8.MatFormField, selector: "mat-form-field", inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"], exportAs: ["matFormField"] }, { kind: "directive", type: i8.MatLabel, selector: "mat-label" }, { kind: "directive", type: i8.MatHint, selector: "mat-hint", inputs: ["align", "id"] }, { kind: "directive", type: i8.MatPrefix, selector: "[matPrefix], [matIconPrefix], [matTextPrefix]", inputs: ["matTextPrefix"] }, { kind: "component", type: i8.MatSelect, selector: "mat-select", inputs: ["aria-describedby", "panelClass", "disabled", "disableRipple", "tabIndex", "hideSingleSelectionIndicator", "placeholder", "required", "multiple", "disableOptionCentering", "compareWith", "value", "aria-label", "aria-labelledby", "errorStateMatcher", "typeaheadDebounceInterval", "sortComparator", "id", "panelWidth", "canSelectNullableOptions"], outputs: ["openedChange", "opened", "closed", "selectionChange", "valueChange"], exportAs: ["matSelect"] }, { kind: "directive", type: i8.MatSelectTrigger, selector: "mat-select-trigger" }, { kind: "component", type: i8.MatOption, selector: "mat-option", inputs: ["value", "id", "disabled"], outputs: ["onSelectionChange"], exportAs: ["matOption"] }, { kind: "directive", type: PlainTooltipDirective, selector: "[hraPlainTooltip]", inputs: ["hraPlainTooltipSize"] }, { kind: "component", type: ViewerCardComponent, selector: "hra-viewer-card", inputs: ["variant", "viewerCardData"] }, { kind: "component", type: ViewerMenuComponent, selector: "hra-viewer-menu", inputs: ["githubIconsUrl", "currentVersion"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.26", ngImport: i0, type: DataViewerComponent, decorators: [{
            type: Component,
            args: [{ selector: 'hra-data-viewer', imports: [
                        HraCommonModule,
                        ButtonsModule,
                        ExpansionPanelModule,
                        FormsModule,
                        IconsModule,
                        MatDividerModule,
                        MatIconModule,
                        MatMenuModule,
                        MatSelectModule,
                        PlainTooltipDirective,
                        ViewerCardComponent,
                        ViewerMenuComponent,
                    ], changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-container hraFeature=\"data-viewer\">\n  <div class=\"header\" hraFeature=\"header\">\n    <div class=\"logos\">\n      @let productIcon = variant() === 'ftu' ? 'product:ftu' : 'product:3d-organ';\n      <hra-icon [svgIcon]=\"productIcon\" />\n      <hra-icon [svgIcon]=\"organ_()?.icon\" />\n    </div>\n    <span class=\"header-label\">\n      @if (variant() === 'ftu') {\n        Functional Tissue Units\n      } @else {\n        3D Reference Objects\n      }\n    </span>\n    <button\n      mat-icon-button\n      hraFeature=\"menu\"\n      hraClickEvent\n      hraIconButtonSize=\"large\"\n      aria-label=\"Open the data viewer's menu\"\n      hraPlainTooltip=\"More\"\n      [matMenuTriggerFor]=\"viewermenu.menu()\"\n    >\n      <mat-icon fontIcon=\"more_vert\" />\n    </button>\n\n    <hra-viewer-menu\n      hraFeature=\"menu\"\n      [currentVersion]=\"releaseVersion_()\"\n      [githubIconsUrl]=\"githubIconsUrl()\"\n      #viewermenu\n    />\n  </div>\n  <div class=\"content\">\n    <div class=\"text-fields\" hraFeature=\"data-selectors\">\n      <mat-form-field class=\"select\" hraFeature=\"release-version\" subscriptSizing=\"dynamic\">\n        <mat-icon matPrefix class=\"search-icon\" fontIcon=\"search\" />\n        <mat-label>Release version</mat-label>\n        <mat-select\n          panelClass=\"options-container\"\n          disableRipple\n          [hraModelChangeEvent]=\"['version']\"\n          [ngModel]=\"releaseVersion_()\"\n          (ngModelChange)=\"releaseVersion.set($event.version)\"\n        >\n          <mat-select-trigger>{{ releaseVersion_().label }}</mat-select-trigger>\n          @for (dataset of releaseVersionData(); track dataset.version) {\n            <mat-option [value]=\"dataset\">\n              <div class=\"release-label\">\n                <span class=\"release-name\">{{ dataset.label }}</span>\n                <span class=\"release-date\">{{ dataset.date }}</span>\n              </div>\n            </mat-option>\n          }\n        </mat-select>\n      </mat-form-field>\n\n      <mat-form-field class=\"select\" hraFeature=\"organ\" subscriptSizing=\"dynamic\">\n        <mat-icon matPrefix class=\"search-icon\" fontIcon=\"search\" />\n        <mat-label>Organ</mat-label>\n        <mat-select\n          class=\"organ-selector\"\n          panelClass=\"options-container\"\n          disableRipple\n          [hraModelChangeEvent]=\"['label']\"\n          [ngModel]=\"organ_()\"\n          (ngModelChange)=\"organ.set($event.label)\"\n        >\n          @for (organ of organData_(); track organ.label) {\n            <mat-option [value]=\"organ\">{{ organ.label }}</mat-option>\n          }\n        </mat-select>\n        @if (organ_() === undefined) {\n          <mat-hint>Please select an organ from this release</mat-hint>\n        }\n      </mat-form-field>\n    </div>\n\n    <div class=\"viewer-cards\" hraFeature=\"cards\">\n      @for (viewerCard of organ_()?.cards; track viewerCard.label) {\n        <hra-viewer-card\n          [hraFeature]=\"getCardFeatureId(viewerCard)\"\n          [variant]=\"variant()\"\n          [viewerCardData]=\"viewerCard\"\n        />\n      }\n    </div>\n  </div>\n</ng-container>\n", styles: [":host{display:block;color:var(--mat-sys-secondary);background-color:var(--mat-sys-on-primary);border-radius:.5rem;border:.0625rem solid var(--mat-sys-outline-variant);overflow:hidden}:host .header,:host .content{padding:1rem}:host .header{font:var(--mat-sys-title-medium);letter-spacing:var(--mat-sys-title-medium-tracking);display:flex;align-items:center;height:4.5rem;background-color:var(--mat-sys-surface-container-low);border-bottom:.0625rem solid var(--mat-sys-outline-variant);gap:1rem}:host .header .header-label{flex-grow:1}:host .logos{display:flex;gap:.25rem}:host .content{display:flex;flex-direction:column;gap:1.5rem}:host .text-fields{display:flex;flex-wrap:wrap;gap:1rem}:host .viewer-cards{display:grid;grid-template-columns:1fr;column-gap:1.5rem;row-gap:1rem}@media(min-width:40rem){:host .viewer-cards{grid-template-columns:1fr 1fr}}:host .select{min-width:15.5rem;height:3rem}:host .select ::ng-deep .mat-mdc-form-field-subscript-wrapper{min-height:1.25rem}:host .select ::ng-deep .mdc-text-field{min-height:3rem}:host .select ::ng-deep .mat-mdc-form-field-flex{min-height:3rem}:host ::ng-deep .mdc-text-field--filled .mdc-floating-label--float-above{transform:translateY(-106%)}:host mat-select-trigger{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking)}.release-label{display:flex;flex-direction:column}.release-label .release-name{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking);--mat-option-label-text-color: var(--mat-sys-secondary)}.release-label .release-date{font:var(--mat-sys-label-small);letter-spacing:var(--mat-sys-label-small-tracking);color:var(--mat-sys-primary)}.mat-mdc-option-active{background-color:rgb(from var(--mat-sys-tertiary) r g b/20%)!important;outline:none!important}.mat-mdc-option-active ::ng-deep .mat-pseudo-checkbox{--mat-pseudo-checkbox-full-selected-checkmark-color: var(--mat-sys-tertiary)}.csv-button{padding:.5rem 1rem}.csv-button .csv-label{display:flex}.csv-button .csv-desc{font:var(--mat-sys-label-small);letter-spacing:var(--mat-sys-label-small-tracking);color:var(--mat-sys-primary)}::ng-deep .mat-mdc-menu-panel{width:15.5rem}\n"] }]
        }], ctorParameters: () => [], propDecorators: { releaseVersionData: [{ type: i0.Input, args: [{ isSignal: true, alias: "releaseVersionData", required: true }] }], variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: true }] }], githubIconsUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "githubIconsUrl", required: true }] }], releaseVersion: [{ type: i0.Input, args: [{ isSignal: true, alias: "releaseVersion", required: false }] }, { type: i0.Output, args: ["releaseVersionChange"] }], organ: [{ type: i0.Input, args: [{ isSignal: true, alias: "organ", required: false }] }, { type: i0.Output, args: ["organChange"] }] } });

/** Schema for viewer file data */
const ViewerFileSchema = z
    .object({
    label: z.string(),
    url: z.string().url(),
})
    .meta({ id: 'DataViewerFile' });
/** Schema for viewer card data */
const ViewerCardSchema = z
    .object({
    label: z.string(),
    alt: z.string().optional(),
    fileUrl: z.string().url(),
    sourceDataUrl: z.string().url(),
    fullscreenUrl: z.string().url().optional(),
    crosswalkUrl: z.string().url().optional(),
    files: ViewerFileSchema.array(),
})
    .meta({ id: 'DataViewerCard' });
/** Schema for organ data */
const ViewerOrganDataSchema = z
    .object({
    label: z.string(),
    icon: z.string(), // This is a mat-icon svg icon
    cards: ViewerCardSchema.array(),
})
    .meta({ id: 'DataViewerOrgan' });
/** Schema for release version data */
const ReleaseVersionDataSchema = z
    .object({
    version: z.string(),
    label: z.string(),
    date: z.string(),
    crosswalkUrl: z.string().url().optional(),
    extractionsSitesUrl: z.string().url().optional(),
    referenceOrgansUrl: z.string().url().optional(),
    organData: ViewerOrganDataSchema.array(),
})
    .meta({ id: 'ReleaseVersionData' });
/** Schema for data viewer variant */
const DataViewerVariantSchema = z.enum(['ftu', '3d-organ']).meta({ id: 'DataViewerVariant' });
/** Schema for data viewer component */
const DataViewerSchema = ContentTemplateSchema.extend({
    component: z.literal('DataViewer'),
    variant: DataViewerVariantSchema,
    githubIconsUrl: z.string(),
    releaseVersionData: ReleaseVersionDataSchema.array(),
}).meta({ id: 'DataViewer' });

/** Content template definition for DataViewerComponent */
const DataViewerDef = {
    component: DataViewerComponent,
    spec: DataViewerSchema,
};

/**
 * Generated bundle index. Do not edit.
 */

export { DataViewerComponent, DataViewerDef, DataViewerSchema, DataViewerVariantSchema, ReleaseVersionDataSchema, ViewerCardSchema, ViewerFileSchema, ViewerOrganDataSchema };
//# sourceMappingURL=hra-ui-design-system-data-viewer.mjs.map
