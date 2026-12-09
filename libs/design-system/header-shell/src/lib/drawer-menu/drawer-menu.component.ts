import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { HraCommonModule } from '@hra-ui/common';
import { LinkDirective } from '@hra-ui/common/router-ext';
import { HeaderShellLink, HeaderShellSection } from '../types/navigation.schema';

/** An item in a drawer menu: a section of links or a single link */
export type HeaderShellDrawerItem = HeaderShellSection | HeaderShellLink;

/**
 * Link list shown in the header shell's drawers.
 * Sections render as expansion panels and links render as full width rows.
 */
@Component({
  selector: 'hra-header-shell-drawer-menu',
  imports: [HraCommonModule, LinkDirective, MatButtonModule, MatDividerModule, MatExpansionModule, MatIconModule],
  templateUrl: './drawer-menu.component.html',
  styleUrl: './drawer-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderShellDrawerMenuComponent {
  /** Sections and links to show */
  readonly items = input.required<HeaderShellDrawerItem[]>();

  /** Emits when a link is clicked */
  readonly linkClick = output<HeaderShellLink>();
}
