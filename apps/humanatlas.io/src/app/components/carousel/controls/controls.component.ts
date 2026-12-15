import { HraCommonModule } from '@hra-ui/common';
import { ChangeDetectionStrategy, Component, ElementRef, input, model, viewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ButtonsModule } from '@hra-ui/design-system/buttons';

/**
 * Contains the pause button, pagination buttons, and bullets for the carousel component
 */
@Component({
  selector: 'hra-carousel-controls',
  imports: [HraCommonModule, MatIconModule, ButtonsModule],
  templateUrl: './controls.component.html',
  styleUrl: './controls.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlsComponent {
  /** Whether the carousel autoplays, which shows the pause button */
  readonly autoplay = input(false);
  /** Whether the slides rotate automatically, toggled by the pause button */
  readonly playing = model(false);

  /** Reference to previous slide button */
  readonly prevButton = viewChild.required('prevButton', { read: ElementRef });
  /** Reference to next slide button */
  readonly nextButton = viewChild.required('nextButton', { read: ElementRef });
  /** Reference to pagination bullets */
  readonly paginationContainer = viewChild.required('paginationContainer', { read: ElementRef });
}
