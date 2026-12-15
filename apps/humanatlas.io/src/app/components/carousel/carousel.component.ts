import { coerceElement } from '@angular/cdk/coercion';
import { MediaMatcher } from '@angular/cdk/layout';
import { HraCommonModule } from '@hra-ui/common';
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

  /** Whether the user prefers reduced motion, which turns off autoplay and its pause button */
  protected readonly reduceMotion = inject(MediaMatcher).matchMedia('(prefers-reduced-motion: reduce)').matches;
  /** Whether the slides rotate: toggled by the pause button, stopped by navigation or keyboard focus */
  protected readonly playing = signal(!this.reduceMotion);

  /** Reference to swiper element */
  private readonly swiper = viewChild.required<ElementRef<SwiperContainer>>('swiper');
  /** Reference to swiper controls element */
  private readonly controls = viewChild.required(ControlsComponent);

  /** Swiper config settings */
  private readonly params = computed((): SwiperOptions => ({
    autoplay: this.reduceMotion
      ? undefined
      : {
          delay: 10000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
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
   * then starts or stops autoplay with the pause button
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
      if (this.playing()) {
        autoplay.start();
      } else {
        autoplay.stop();
      }
    });
  }
}
