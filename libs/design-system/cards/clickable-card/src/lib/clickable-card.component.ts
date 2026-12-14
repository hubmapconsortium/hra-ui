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
import {
  ClickableCardAppearance,
  ClickableCardLabelStyle,
  ClickableCardTrailingIconPosition,
} from './clickable-card.schema';

/**
 * Card that is one link, named by its title.
 * Optional slots, in order: media (`[hraClickableCardMedia]`), eyebrow (`[hraClickableCardEyebrow]`),
 * title (`[hraClickableCardTitle]`), supporting text (`[hraClickableCardSupportingText]`) and free content.
 * The eyebrow, label and description inputs fill their slots when nothing is projected into them.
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
  /** Small text above the title */
  readonly eyebrow = input<string>();
  /** Card title, also the link's accessible name. Required unless the title slot is filled */
  readonly label = input<string>();
  /** Text style of the title */
  readonly labelStyle = input<ClickableCardLabelStyle>('title-small');
  /** Supporting text below the title */
  readonly description = input<string>();
  /** Url the card links to */
  readonly link = input.required<string>();
  /** Whether the link opens in a new tab */
  readonly external = input(false, { transform: booleanAttribute });
  /** Material icon in the bottom-right corner, such as `arrow_right_alt`. Hidden when unset */
  readonly trailingIcon = input<string>();
  /** Where the trailing icon sits: the bottom-right corner, or at the end of the content, vertically centered */
  readonly trailingIconPosition = input<ClickableCardTrailingIconPosition>('corner');
  /** Heading level of the title */
  readonly level = input(3, { transform: numberAttribute });

  /** Id prefix for the title, supporting text and new tab hint */
  private readonly id = inject(_IdGenerator).getId('hra-clickable-card-');
  /** Id of the title, which names the link */
  protected readonly titleId = `${this.id}-title`;
  /** Id of the supporting text */
  protected readonly supportingTextId = `${this.id}-supporting-text`;
  /** Id of the hint that describes external links */
  protected readonly newTabHintId = `${this.id}-new-tab-hint`;

  /** Ids of the supporting text and new tab hint, which describe the link */
  protected readonly describedBy = computed(() =>
    this.external() ? `${this.supportingTextId} ${this.newTabHintId}` : this.supportingTextId,
  );
}
