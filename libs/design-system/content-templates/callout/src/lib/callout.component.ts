import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MarkdownComponent } from '@hra-ui/design-system/content-templates/markdown';

/**
 * Highlighted note with an icon and markdown text.
 */
@Component({
  selector: 'hra-callout',
  imports: [MatIconModule, MarkdownComponent],
  templateUrl: './callout.component.html',
  styleUrl: './callout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--hra-callout-background-color]': 'backgroundColor()',
    '[style.--hra-callout-text-color]': 'textColor()',
    '[style.--hra-callout-icon-color]': 'iconColor()',
    '[style.--hra-callout-border-width]': 'borderWidth()',
  },
})
export class CalloutComponent {
  /** Material Symbols icon name */
  readonly icon = input('info');

  /** Markdown text */
  readonly description = input<string>();

  /** Background color */
  readonly backgroundColor = input<string>();

  /** Text color */
  readonly textColor = input<string>();

  /** Icon and border color */
  readonly iconColor = input<string>();

  /** Border width; `0px` hides the border */
  readonly borderWidth = input<string>();
}
