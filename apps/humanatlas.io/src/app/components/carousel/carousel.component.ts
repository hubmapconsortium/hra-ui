import { coerceElement } from '@angular/cdk/coercion';
import { HraCommonModule, WINDOW } from '@hra-ui/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  CUSTOM_ELEMENTS_SCHEMA,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { register, SwiperContainer } from 'swiper/element/bundle';
import { SwiperOptions } from 'swiper/types';
import { CarouselItem } from './carousel.schema';
import { ContentComponent } from './content/content.component';
import { ControlsComponent } from './controls/controls.component';

/**
 * Carousel component for displaying slides
 */
@Component({
  selector: 'hra-carousel',
  imports: [HraCommonModule, ControlsComponent, ContentComponent],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'region',
    'aria-roledescription': 'carousel',
    'aria-label': 'Highlights',
  },
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CarouselComponent {
  /** Details of slides to be displayed inside the carousel */
  readonly items = input.required<CarouselItem[]>();

  /** Whether the slides rotate: off with reduced motion, toggled by the pause button, turned off by navigation */
  protected readonly playing = signal(
    !(inject(WINDOW)?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false),
  );
  /** Whether a pointer is over the slides */
  protected readonly hovered = signal(false);
  /** Whether focus is inside the slides */
  protected readonly focused = signal(false);

  /** Reference to swiper element */
  private readonly swiper = viewChild.required<ElementRef<SwiperContainer>>('swiper');
  /** Reference to swiper controls element */
  private readonly controls = viewChild.required(ControlsComponent);

  /** Swiper config settings */
  private readonly params = computed((): SwiperOptions => ({
    autoplay: {
      delay: 10000,
      disableOnInteraction: true,
    },
    effect: 'fade',
    fadeEffect: {
      crossFade: true,
    },
    navigation: {
      prevEl: coerceElement(this.controls().prevButton()),
      nextEl: coerceElement(this.controls().nextButton()),
    },
    pagination: {
      enabled: true,
      clickable: true,
      el: coerceElement(this.controls().paginationContainer()),
    },
    resizeObserver: false,
    rewind: true,
  }));

  /**
   * Registers swiper, initializes the carousel swiper element with config,
   * then runs autoplay only while playing and the slides aren't hovered or focused
   */
  constructor() {
    register();

    effect(() => {
      const swiperEl = coerceElement(this.swiper());
      Object.assign(swiperEl, this.params());
      swiperEl.initialize();
    });

    effect(() => {
      const { autoplay } = coerceElement(this.swiper()).swiper;
      if (this.playing() && !this.hovered() && !this.focused()) {
        autoplay.start();
      } else {
        autoplay.stop();
      }
    });
  }

  /**
   * Stops rotation for good when someone changes the slide.
   * Autoplay is stopped by then: by Swiper (disableOnInteraction), or by hover, focus, or the pause button.
   */
  protected onSlideChange(): void {
    if (!coerceElement(this.swiper()).swiper.autoplay.running) {
      this.playing.set(false);
    }
  }
}
