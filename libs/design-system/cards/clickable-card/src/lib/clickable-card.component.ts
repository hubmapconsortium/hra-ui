import { _IdGenerator } from '@angular/cdk/a11y';
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, numberAttribute } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { LinkDirective } from '@hra-ui/common/router-ext';
import { ClickableCardAppearance } from './clickable-card.schema';

/**
 * Card that is one link, named by its label.
 * Optional slots, in order: media (`[hraClickableCardMedia]`), eyebrow, label, description, tags and free content.
 * Slots must not hold links, buttons or other controls.
 */
@Component({
  selector: 'hra-clickable-card',
  imports: [MatChipsModule, LinkDirective],
  templateUrl: './clickable-card.component.html',
  styleUrl: './clickable-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"hra-clickable-card-appearance-" + appearance()',
  },
})
export class ClickableCardComponent {
  /** Card appearance */
  readonly appearance = input<ClickableCardAppearance>('outlined');
  /** Small label above the label */
  readonly eyebrow = input<string>();
  /** Card title, also the link's accessible name */
  readonly label = input.required<string>();
  /** Supporting text below the label */
  readonly description = input<string>();
  /** Tags below the description */
  readonly tags = input<string[]>([]);
  /** Url the card links to */
  readonly link = input.required<string>();
  /** Whether the link opens in a new tab */
  readonly external = input(false, { transform: booleanAttribute });
  /** Heading level of the label */
  readonly level = input(3, { transform: numberAttribute });

  /** Id of the hint that describes external links */
  protected readonly newTabHintId = inject(_IdGenerator).getId('hra-clickable-card-new-tab-hint-');
}
