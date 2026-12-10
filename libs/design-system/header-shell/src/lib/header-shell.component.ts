import { CdkTrapFocus } from '@angular/cdk/a11y';
import { ConnectedPosition, Overlay, OverlayModule } from '@angular/cdk/overlay';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule, ProgressBarMode } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { EventType } from '@angular/router';
import { watchBreakpoint } from '@hra-ui/cdk/breakpoints';
import { HraCommonModule } from '@hra-ui/common';
import { injectRouter, LinkDirective } from '@hra-ui/common/router-ext';
import { BreadcrumbItem, BreadcrumbsComponent } from '@hra-ui/design-system/buttons/breadcrumbs';
import { CtaBarComponent } from '@hra-ui/design-system/navigation/cta-bar';
import { InlineSVGModule, type SVGScriptEvalMode } from 'ng-inline-svg-2';
import { filter } from 'rxjs';
import { HeaderShellDrawerItem, HeaderShellDrawerMenuComponent } from './drawer-menu/drawer-menu.component';
import { APPS, NAVIGATION_ITEMS } from './static-data/parsed';
import { HeaderShellLink, HeaderShellNavigationItem, HeaderShellSection } from './types/navigation.schema';

/** Call to action configuration */
export interface HeaderShellCtaConfig {
  /** Action text */
  action: string;
  /** Action description */
  description: string;
  /** Action url */
  url: string;
}

/** Drawers open below the bar and span the rest of the window */
const DRAWER_POSITIONS: ConnectedPosition[] = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
];

/** Window width where the bar shows its navigation and the local navigation drawer goes away */
const MEDIUM_BREAKPOINT = '(min-width: 960px)';

/** Counter for unique drawer ids */
let nextId = 0;

/**
 * Sorts links by label, ignoring case
 *
 * @param links Links to sort
 * @returns A sorted copy of the links
 */
function sortByLabel(links: HeaderShellLink[]): HeaderShellLink[] {
  return [...links].sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }));
}

/**
 * Global HRA header, modeled on AtlasNG's header shell.
 * Shows the logo, navigation, app-specific actions and an apps menu, plus an optional call to action,
 * breadcrumbs and progress bar. Below 960px the navigation moves into a drawer.
 */
@Component({
  selector: 'hra-header-shell',
  imports: [
    HraCommonModule,
    CdkTrapFocus,
    OverlayModule,
    InlineSVGModule,
    LinkDirective,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    MatProgressBarModule,
    MatTooltipModule,
    BreadcrumbsComponent,
    CtaBarComponent,
    HeaderShellDrawerMenuComponent,
  ],
  templateUrl: './header-shell.component.html',
  styleUrl: './header-shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderShellComponent {
  /** Logo link */
  readonly logoLink = input('https://humanatlas.io/');
  /** Logo image */
  readonly logoSrc = input('assets/brand/logo/small.svg');
  /** Navigation items shown in the bar and in the local navigation drawer */
  readonly navigationItems = input<HeaderShellNavigationItem[]>(NAVIGATION_ITEMS);
  /** App categories shown in the apps menu. Each category is sorted by label */
  readonly apps = input<HeaderShellSection[]>(APPS);
  /** Call to action configuration */
  readonly cta = input<HeaderShellCtaConfig>();
  /** Breadcrumb items */
  readonly breadcrumbs = input<BreadcrumbItem[]>();
  /**
   * Progress bar progress.
   * Use `true` for an indeterminate bar and values between `0` and `100` for a determinate bar.
   * Using false disables and hides the progress bar.
   */
  readonly progress = input<boolean | number>(false);

  /** Whether the user has dismissed the call to action */
  readonly ctaDismissed = model(false);
  /** Whether the local navigation drawer is open */
  readonly localNavigationExpanded = model(false);
  /** Whether the apps menu is open */
  readonly appsMenuExpanded = model(false);

  /** Emits when the local navigation button is clicked */
  readonly localNavigationClick = output();
  /** Emits when the apps button is clicked */
  readonly appsMenuClick = output();

  /** Id of the local navigation drawer */
  protected readonly localNavigationId = `hra-header-shell-local-navigation-${nextId}`;
  /** Id of the apps menu drawer */
  protected readonly appsMenuId = `hra-header-shell-apps-menu-${nextId++}`;
  /** Never run scripts in the inline logo */
  protected readonly NEVER_EVAL_SCRIPTS = 'never' as SVGScriptEvalMode;
  /** Drawer overlay positions */
  protected readonly drawerPositions = DRAWER_POSITIONS;
  /** Drawers block page scrolling while open */
  protected readonly drawerScrollStrategy = inject(Overlay).scrollStrategies.block();

  /** Id of the open menu, if any */
  protected readonly activeMenuId = signal<string | undefined>(undefined);

  /** Progress bar mode */
  protected readonly progressMode = computed((): ProgressBarMode => {
    return typeof this.progress() === 'boolean' ? 'indeterminate' : 'determinate';
  });

  /** Items for the local navigation drawer: each menu becomes a section of its links */
  protected readonly localNavigationItems = computed(() =>
    this.navigationItems().map((item): HeaderShellDrawerItem => {
      if (!('groups' in item)) {
        return item;
      }

      const links = item.groups.flatMap((group) => group.items);
      return { id: item.id, label: item.label, items: item.featured ? [item.featured, ...links] : links };
    }),
  );

  /** App categories with their apps sorted by label */
  protected readonly sortedApps = computed(() =>
    this.apps().map((section) => ({ ...section, items: sortByLabel(section.items) })),
  );

  /** Whether the window is at least 960px wide */
  private readonly isMediumUp = watchBreakpoint(MEDIUM_BREAKPOINT);

  /** Initialize the header shell */
  constructor() {
    effect(() => {
      if (this.isMediumUp()) {
        untracked(() => this.localNavigationExpanded.set(false));
      } else {
        untracked(() => this.activeMenuId.set(undefined));
      }
    });

    injectRouter({ optional: true })
      ?.events.pipe(
        takeUntilDestroyed(),
        filter((event) => event.type === EventType.NavigationEnd || event.type === EventType.NavigationSkipped),
      )
      .subscribe(() => this.closeAll());
  }

  /** Toggles the local navigation drawer and closes the apps menu */
  toggleLocalNavigation(): void {
    this.localNavigationExpanded.update((expanded) => !expanded);
    this.appsMenuExpanded.set(false);
    this.localNavigationClick.emit();
  }

  /** Toggles the apps menu and closes the local navigation drawer and any menu */
  toggleAppsMenu(): void {
    this.appsMenuExpanded.update((expanded) => !expanded);
    this.localNavigationExpanded.set(false);
    this.activeMenuId.set(undefined);
    this.appsMenuClick.emit();
  }

  /**
   * Toggles a navigation menu and closes the apps menu
   *
   * @param id Id of the menu to toggle
   */
  toggleMenu(id: string): void {
    this.activeMenuId.update((current) => (current === id ? undefined : id));
    this.appsMenuExpanded.set(false);
  }

  /** Closes every drawer and menu */
  closeAll(): void {
    this.localNavigationExpanded.set(false);
    this.appsMenuExpanded.set(false);
    this.activeMenuId.set(undefined);
  }
}
