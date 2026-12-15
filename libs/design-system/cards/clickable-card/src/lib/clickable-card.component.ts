import { _IdGenerator } from '@angular/cdk/a11y';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  numberAttribute,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { LinkDirective } from '@hra-ui/common/router-ext';
import { ClickableCardAppearance, ClickableCardTrailingIconPosition } from './clickable-card.schema';

/**
 * Card that is one link, named by its label.
 * Optional slots, in order: media (`[hraClickableCardMedia]`), eyebrow, label, description and free content.
 * An optional trailing icon sits in the bottom-right corner, or at the end of the content,
 * and moves right on hover and focus,
 * and media images zoom in slightly.
 * Slots must not hold links, buttons or other controls.
 */
@Component({
  selector: 'hra-clickable-card',
  imports: [MatIconModule, LinkDirective],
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
  /** Whether the label uses emphasized body large text instead of title small */
  readonly emphasized = input(false, { transform: booleanAttribute });
  /** Supporting text below the label */
  readonly description = input<string>();
  /** Url the card links to */
  readonly link = input.required<string>();
  /** Whether the link opens in a new tab */
  readonly external = input(false, { transform: booleanAttribute });
  /** Material icon in the bottom-right corner, such as `arrow_right_alt`. Hidden when unset */
  readonly trailingIcon = input<string>();
  /** Where the trailing icon sits: the bottom-right corner, or at the end of the content, vertically centered */
  readonly trailingIconPosition = input<ClickableCardTrailingIconPosition>('corner');
  /** Heading level of the label */
  readonly level = input(3, { transform: numberAttribute });

  /** Id prefix for the label, description and new tab hint */
  private readonly id = inject(_IdGenerator).getId('hra-clickable-card-');
  /** Id of the label, which names the link */
  protected readonly labelId = `${this.id}-label`;
  /** Id of the description */
  protected readonly descriptionId = `${this.id}-description`;
  /** Id of the hint that describes external links */
  protected readonly newTabHintId = `${this.id}-new-tab-hint`;

  /** Ids of the description and new tab hint, which describe the link */
  protected readonly describedBy = computed(() => {
    const ids = [this.description() && this.descriptionId, this.external() && this.newTabHintId];
    return ids.filter(Boolean).join(' ') || null;
  });
}
