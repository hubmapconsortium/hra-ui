import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DeferBlockState } from '@angular/core/testing';
import { provideIcons } from '@hra-ui/design-system/icons';
import { render, RenderResult, screen } from '@testing-library/angular';
import { mock } from 'jest-mock-extended';
import { CountCardComponent } from './count-card.component';

describe('CountCardComponent', () => {
  const inputs = { count: 250, suffix: '+', label: 'Datasets', icon: 'misc:data' };

  async function setup(): Promise<RenderResult<CountCardComponent>> {
    return render(CountCardComponent, {
      inputs,
      providers: [provideIcons(), provideHttpClient(), provideHttpClientTesting()],
    });
  }

  function getDisplayedCount(result: RenderResult<CountCardComponent>): string | undefined {
    return result.container.querySelector('.count [aria-hidden="true"]')?.textContent?.trim();
  }

  async function scrollIntoView(result: RenderResult<CountCardComponent>): Promise<void> {
    await result.renderDeferBlock(DeferBlockState.Complete);
    jest.advanceTimersByTime(2000);
    result.fixture.detectChanges();
  }

  beforeEach(() => {
    jest.useFakeTimers();
    window.IntersectionObserver = jest.fn().mockReturnValue(mock<IntersectionObserver>());
  });

  afterEach(() => {
    jest.useRealTimers();
    delete (window as Partial<typeof globalThis>).IntersectionObserver;
    delete (window as Partial<Window>).matchMedia;
  });

  it('should put the final count in the text for assistive technology', async () => {
    await setup();
    expect(screen.getByText('250+')).toHaveClass('cdk-visually-hidden');
  });

  it('should show zero until the count is in view', async () => {
    const result = await setup();
    expect(getDisplayedCount(result)).toBe('0+');
  });

  it('should count up once the count is in view', async () => {
    const result = await setup();
    await scrollIntoView(result);
    expect(getDisplayedCount(result)).toBe('250+');
  });

  it('should show the final count without animating when the user prefers reduced motion', async () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true });
    const result = await setup();
    await result.renderDeferBlock(DeferBlockState.Complete);

    expect(getDisplayedCount(result)).toBe('250+');
  });
});
