import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { HraCommonModule } from '@hra-ui/common';
import { findOrThrow } from '@hra-ui/common/array-util';
import { RouterExtModule } from '@hra-ui/common/router-ext';
import { InlineSVGModule, type SVGScriptEvalMode } from 'ng-inline-svg-2';
import { PlainTooltipDirective } from '@hra-ui/design-system/tooltips/plain-tooltip';
import { BrandLogoSize, injectBrandLogos } from './brand-logos';

/** Brand logo */

/** Brand Logo Component */
@Component({
  selector: 'hra-brand-logo',
  imports: [HraCommonModule, InlineSVGModule, PlainTooltipDirective, RouterExtModule],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"hra-brand-logo-size-" + size()',
  },
})
export class BrandLogoComponent {
  /** Size of the logo */
  readonly size = input<BrandLogoSize>('regular');

  /** Tooltip shown on hover and focus. None by default. */
  readonly tooltip = input<string>();

  /** Brand configuration from injection token */
  readonly brandConfig = input(injectBrandLogos());

  /** SVG script eval mode */
  protected readonly NEVER_EVAL_SCRIPTS = 'never' as SVGScriptEvalMode;

  /** Logo data */
  protected readonly data = computed(() => findOrThrow(this.brandConfig().logos, ({ size }) => size === this.size()));
}
