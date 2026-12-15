import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { HraCommonModule } from '@hra-ui/common';

/**
 * Layout component that allows for grid arrangement of child elements.
 */
@Component({
  selector: 'hra-grid-container',
  imports: [HraCommonModule],
  template: '<ng-content />',
  styleUrl: './grid-container.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.max-columns]': 'maxColumns() !== undefined',
    '[style.--hra-grid-container-item-min-width]': 'itemMinWidth()',
    '[style.--hra-grid-container-max-columns]': 'maxColumns()',
    '[style.--hra-grid-container-gap]': 'gap()',
  },
})
export class GridContainerComponent {
  /** Minimum item width */
  readonly itemMinWidth = input<string>();

  /**
   * Maximum number of columns. Empty columns are kept,
   * so grids with the same value line up even when one has fewer items.
   */
  readonly maxColumns = input<number>();

  /** Space between rows and columns */
  readonly gap = input<string>();
}
