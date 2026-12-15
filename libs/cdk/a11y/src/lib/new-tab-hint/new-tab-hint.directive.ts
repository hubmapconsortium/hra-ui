import { _IdGenerator } from '@angular/cdk/a11y';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  inject,
  input,
  inputBinding,
  ViewContainerRef,
} from '@angular/core';

/** `target` keywords that navigate an existing browsing context instead of opening a new one */
const EXISTING_CONTEXT_TARGETS = new Set(['', '_self', '_parent', '_top']);

/**
 * Hidden element holding the text of a {@link NewTabHintDirective}. Assistive technology reads it only through
 * the link's `aria-describedby`, so it isn't announced again when reading the page.
 */
@Component({
  selector: 'hra-new-tab-hint-text',
  template: 'Opens in a new tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    hidden: '',
    '[id]': 'id()',
  },
})
export class NewTabHintTextComponent {
  /** Id referenced by the link's `aria-describedby` */
  readonly id = input.required<string>();
}

/**
 * Describes a link that opens in a new tab with an "Opens in a new tab" hint, referenced through `aria-describedby`
 * so it is announced even when the link sets `aria-label`.
 * The hint applies only while the `target` input opens a new browsing context.
 * The directive doesn't set `rel`.
 *
 * Pass other descriptions through the directive's `aria-describedby` input, not `[attr.aria-describedby]`.
 * Don't combine it with `matTooltip` on the same element: the tooltip writes `aria-describedby` itself.
 *
 * Port of AtlasNG's `angNewTabHint` (`@atlasng/cdk/a11y`), without localization.
 *
 * @example
 * ```html
 * <a hraNewTabHint target="_blank" href="https://example.com">Example</a>
 * ```
 */
@Directive({
  selector: '[hraNewTabHint]',
  host: {
    '[attr.target]': 'target()',
    '[attr.aria-describedby]': 'describedby()',
  },
})
export class NewTabHintDirective {
  /** Browsing context the link opens in */
  readonly target = input<string | null>();

  /** Space-separated ids of elements describing the link, announced before the hint */
  readonly ariaDescribedby = input<string | null>(null, { alias: 'aria-describedby' });

  /** Whether the link opens a new browsing context */
  private readonly opensNewTab = computed(() => {
    const target = this.target();
    return typeof target === 'string' && !EXISTING_CONTEXT_TARGETS.has(target.toLowerCase());
  });

  /** Id of the hidden hint element */
  private readonly hintId = inject(_IdGenerator).getId('hra-new-tab-hint-');

  /** Ids describing the link: the consumer's descriptions followed by the hint while it applies */
  protected readonly describedby = computed(
    () => [this.ariaDescribedby(), this.opensNewTab() ? this.hintId : null].filter(Boolean).join(' ') || null,
  );

  /** Renders the hidden hint element after the link */
  constructor() {
    inject(ViewContainerRef).createComponent(NewTabHintTextComponent, {
      bindings: [inputBinding('id', () => this.hintId)],
    });
  }
}
