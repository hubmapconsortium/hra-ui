import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { fireEvent, render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { register, SwiperContainer } from 'swiper/element/bundle';

import { CarouselComponent } from './carousel.component';
import { CarouselItem } from './carousel.schema';

describe('CarouselComponent', () => {
  const mockItems: CarouselItem[] = [
    {
      tagline: 'Slide 1',
      description: 'Description 1',
      imageSrc: '/assets/image1.png',
      action: 'Action 1',
      link: { url: 'https://example.com/1' },
    },
    {
      tagline: 'Slide 2',
      description: 'Description 2',
      imageSrc: '/assets/image2.png',
      action: 'Action 2',
      link: { route: '/route2' },
    },
  ];

  const providers = [provideHttpClient(), provideRouter([])];

  async function setup(inputs = { items: mockItems }) {
    const result = await render(CarouselComponent, { providers, inputs });
    return result;
  }

  /** Swiper loads only its core modules under Jest, so this stands in for its autoplay module */
  const autoplay = {
    running: false,
    start: () => (autoplay.running = true),
    stop: () => (autoplay.running = false),
  };

  function getSwiperElement(): SwiperContainer {
    return document.querySelector('swiper-container') as SwiperContainer;
  }

  beforeAll(() => {
    register();
    const swiperContainer = customElements.get('swiper-container') as CustomElementConstructor;
    jest.spyOn(swiperContainer.prototype, 'initialize').mockImplementation(function (this: SwiperContainer) {
      Object.assign(this, { swiper: { autoplay } });
    });
  });

  beforeEach(() => {
    autoplay.running = false;
  });

  afterEach(() => {
    delete (window as Partial<Window>).matchMedia;
  });

  it('should create', async () => {
    await setup();
    const slide1 = screen.getByText('Slide 1');
    expect(slide1).toBeInTheDocument();
  });

  it('should render swiper container and slides for all items', async () => {
    await render(CarouselComponent, {
      providers,
      inputs: { items: mockItems },
    });

    const slide1 = screen.getByText('Slide 1');
    const slide2 = screen.getByText('Slide 2');

    expect(slide1).toBeInTheDocument();
    expect(slide2).toBeInTheDocument();
  });

  it('should render carousel controls', async () => {
    await render(CarouselComponent, {
      providers,
      inputs: { items: mockItems },
    });

    const controls = document.querySelector('hra-carousel-controls');
    expect(controls).toBeInTheDocument();
  });

  it('should be a labeled carousel region', async () => {
    await setup();
    const region = screen.getByRole('region', { name: 'Highlights' });
    expect(region).toHaveAttribute('aria-roledescription', 'carousel');
  });

  it('should rotate the slides until the pause button is pressed', async () => {
    await setup();
    expect(autoplay.running).toBe(true);

    await userEvent.click(screen.getByRole('button', { name: 'Pause slideshow' }));
    expect(autoplay.running).toBe(false);

    await userEvent.click(screen.getByRole('button', { name: 'Play slideshow' }));
    expect(autoplay.running).toBe(true);
  });

  it('should pause while the slides are hovered or focused', async () => {
    await setup();
    const swiperEl = getSwiperElement();

    fireEvent.pointerEnter(swiperEl);
    expect(autoplay.running).toBe(false);
    fireEvent.pointerLeave(swiperEl);
    expect(autoplay.running).toBe(true);

    fireEvent.focusIn(swiperEl);
    expect(autoplay.running).toBe(false);
    fireEvent.focusOut(swiperEl);
    expect(autoplay.running).toBe(true);
  });

  it('should keep rotating when autoplay changes the slide', async () => {
    await setup();
    fireEvent(getSwiperElement(), new CustomEvent('swiperslidechangetransitionstart'));
    expect(screen.getByRole('button', { name: 'Pause slideshow' })).toBeInTheDocument();
  });

  it('should stop rotating when someone changes the slide', async () => {
    await setup();
    const swiperEl = getSwiperElement();
    autoplay.stop();
    fireEvent(swiperEl, new CustomEvent('swiperslidechangetransitionstart'));

    expect(screen.getByRole('button', { name: 'Play slideshow' })).toBeInTheDocument();
    fireEvent.pointerLeave(swiperEl);
    expect(autoplay.running).toBe(false);
  });

  it('should not rotate when the user prefers reduced motion', async () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true });
    await setup();

    expect(autoplay.running).toBe(false);
    expect(screen.getByRole('button', { name: 'Play slideshow' })).toBeInTheDocument();
  });
});
