import { CdkConnectedOverlay, ConnectedPosition, Overlay, OverlayModule } from '@angular/cdk/overlay';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule, ProgressBarMode } from '@angular/material/progress-bar';
import { EventType } from '@angular/router';
import { watchBreakpoint } from '@hra-ui/cdk/breakpoints';
import { injectRouter, LinkDirective } from '@hra-ui/common/router-ext';
import { BrandModule } from '@hra-ui/design-system/brand';
import { ButtonsModule } from '@hra-ui/design-system/buttons';
import { BreadcrumbItem } from '@hra-ui/design-system/buttons/breadcrumbs';
import { CtaBarComponent } from '@hra-ui/design-system/navigation/cta-bar';
import { PlainTooltipDirective } from '@hra-ui/design-system/tooltips/plain-tooltip';
import { explicitEffect } from 'ngxtension/explicit-effect';
import { filter } from 'rxjs';
import { DesktopMenuComponent } from './desktop-menu/desktop-menu.component';
import { MobileMenuComponent } from './mobile-menu/mobile-menu.component';
import { HUBMAP_MENU, MENUS } from './static-data/parsed';
import { Menu } from './types/menus.schema';
import { HraCommonModule } from '@hra-ui/common';

/** Call to action configuration */
export interface CtaConfig {
  /** Action text */
  action: string;
  /** Action description */
  description: string;
  /** Action url */
  url: string;
  /** Whether the url is on another site and opens in a new tab */
  external?: boolean;
}

/** Header bar height in pixels, for inputs that take a number. Matches `--hra-header-height` */
export const HEADER_HEIGHT_PX = 56;
/** Breadcrumb row height in pixels, with the divider above it. Matches `--hra-header-breadcrumbs-height` */
export const HEADER_BREADCRUMBS_HEIGHT_PX = 41;

/** Position of the mobile menu overlay */
const MOBILE_MENU_POSITIONS: ConnectedPosition[] = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
];
/** Position of the desktop menu overlay */
const DESKTOP_MENU_POSITIONS: ConnectedPosition[] = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetX: -16, offsetY: 16 },
];

/**
 * Global navigation header.
 * Includes a call to action bar, navigation menus, breadcrumbs, and a progress bar.
 */
@Component({
  selector: 'hra-header',
  imports: [
    HraCommonModule,
    LinkDirective,
    OverlayModule,
    MatDividerModule,
    MatIconModule,
    MatProgressBarModule,
    BrandModule,
    ButtonsModule,
    CtaBarComponent,
    DesktopMenuComponent,
    MobileMenuComponent,
    PlainTooltipDirective,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  /** Call to action configuration */
  readonly cta = input<CtaConfig>();
  /** Hubmap menu data */
  readonly hubmapMenu = input(HUBMAP_MENU);
  /** All other menus */
  readonly menus = input(MENUS);

  /** Breadcrumb items */
  readonly breadcrumbs = input<BreadcrumbItem[]>();
  /**
   * Where the navigation categories sit on wide screens: at the start, after the logo and a divider,
   * like AtlasNG's header shell, or at the end, by the menu button
   */
  readonly navigationPosition = input<'start' | 'end'>('start');
  /**
   * Progress bar progress.
   * Use `true` for an indeterminate bar and values between `0` and `100` for a determinate bar.
   * Using false disables and hides the progress bar.
   */
  readonly progress = input<boolean | number>(false);

  /** Whether the user has dismissed the call to action */
  readonly ctaDismissed = model(false);

  /** Progress bar mode */
  protected readonly progressMode = computed((): ProgressBarMode => {
    return typeof this.progress() === 'boolean' ? 'indeterminate' : 'determinate';
  });

  /** Whether the screen is too narrow for the desktop menus (below Material's medium breakpoint) */
  protected readonly isMobile = watchBreakpoint('(max-width: 959.98px)');
  /** Icon for the main menu button */
  protected readonly mainMenuIcon = computed(() => {
    if (this.isMenuActive('main')) {
      return 'close';
    }
    return this.isMobile() ? 'menu' : 'apps';
  });
  /** Reference to this component's html element */
  private readonly elementRef = inject<ElementRef<Element>>(ElementRef);

  /** Overlay positions for the mobile menu */
  protected readonly mobileMenuPositions = MOBILE_MENU_POSITIONS;
  /** Overlay positions for the desktop menu */
  protected readonly desktopMenuPositions = DESKTOP_MENU_POSITIONS;
  /** Blocking overlay scroll strategy */
  protected readonly mobileMenuBlockScroll = inject(Overlay).scrollStrategies.block();
  /** Offset from top to the menu. Used to calculate menu heights and max heights */
  protected readonly menuOffsetPx = signal<number>(0);
  /** Mobile menu height. Fills the visible screen, so mobile browser toolbars don't cover its bottom */
  protected readonly mobileMenuHeight = computed(() => `calc(100dvh - ${this.menuOffsetPx()}px)`);
  /** Desktop menu max height */
  protected readonly desktopMenuMaxHeight = computed(() => `calc(100vh - ${this.menuOffsetPx()}px - 16px)`);
  /** Mobile menu overlay origin */
  private readonly mobileMenuOrigin = viewChild.required('mobileMenuOrigin', { read: ElementRef });
  /** Desktop menu overlay origin */
  private readonly desktopMenuOrigin = viewChild.required('desktopMenuOrigin', { read: ElementRef });
  /** Reference to the mobile overlay */
  private readonly mobileMenuOverlay = viewChild('mobileMenuOverlay', { read: CdkConnectedOverlay });
  /** Currently open menu or undefined */
  private readonly activeMenu = signal<Menu | 'main' | undefined>(undefined);

  /** Initialize the header */
  constructor() {
    effect((cleanup) => {
      if (this.activeMenu() !== undefined) {
        const observer = this.attachResizeObserver();
        cleanup(() => observer.disconnect());
      }
    });

    explicitEffect([this.menuOffsetPx], () => this.updateMenuPositions(), { defer: true });

    injectRouter({ optional: true })
      ?.events.pipe(
        takeUntilDestroyed(),
        filter((navigationEvent) =>
          [EventType.NavigationEnd, EventType.NavigationSkipped].includes(navigationEvent.type),
        ),
      )
      .subscribe(() => this.closeMenu());
  }

  /**
   * Determine whether the specified menu is open
   *
   * @param menu The menu to check
   * @returns true if the menu is open, false otherwise
   */
  isMenuActive(menu: Menu | 'main'): boolean {
    return this.activeMenu() === menu;
  }

  /**
   * Toggles a menu open or close
   *
   * @param menu Menu to toggle
   */
  toggleMenu(menu: Menu | 'main'): void {
    this.activeMenu.update((current) => (menu !== current ? menu : undefined));
  }

  /**
   * Closes any active menu
   */
  closeMenu(menu?: Menu | 'main'): void {
    this.activeMenu.update((current) => (menu !== undefined && current !== menu ? current : undefined));
  }

  /**
   * Creates and attaches a resize observer that updates the menu offset
   * whenever the header size changes
   *
   * @returns The resize observer
   */
  private attachResizeObserver(): ResizeObserver {
    const observer = new ResizeObserver(() => this.updateMenuOffset());
    observer.observe(this.elementRef.nativeElement, { box: 'border-box' });
    this.updateMenuOffset();
    return observer;
  }

  /**
   * Computes the bounding box for the menu's overlay origin element
   *
   * @returns The computed bounding box
   */
  private getMenuOriginBbox(): DOMRect {
    const origin = this.isMobile() ? this.mobileMenuOrigin() : this.desktopMenuOrigin();
    return (origin.nativeElement as Element).getBoundingClientRect();
  }

  /**
   * Updates the menu offset based on the overlay origin's bounding box
   */
  private updateMenuOffset(): void {
    const { bottom } = this.getMenuOriginBbox();
    this.menuOffsetPx.set(bottom);
  }

  /**
   * Notify menu overlays of position changes
   */
  private updateMenuPositions(): void {
    /* istanbul ignore next */
    this.mobileMenuOverlay()?.overlayRef?.updatePosition();
  }
}
