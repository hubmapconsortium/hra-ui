import { render } from '@testing-library/angular';
import { PageSectionComponent } from './page-section.component';
import { mock } from 'jest-mock-extended';
import { PageSectionService } from './services/page-section.service';

describe('PageSectionComponent', () => {
  it('should render', async () => {
    const promise = render(PageSectionComponent, { inputs: { tagline: 'AAA' } });
    await expect(promise).resolves.toBeTruthy();
  });

  it.each([
    [1, true],
    [2, true],
    [3, false],
    [6, false],
    [7, true],
  ])('should mark level %i content as underlined: %s', async (level, underlined) => {
    const { container } = await render(PageSectionComponent, { inputs: { tagline: 'AAA', level } });
    expect(container.querySelector('section > .content')?.classList.contains('underlined')).toBe(underlined);
  });

  it('should register itself with the PageSectionService', async () => {
    const service = mock<PageSectionService>();
    const { fixture } = await render(PageSectionComponent, {
      inputs: { tagline: 'BBB' },
      providers: [
        {
          provide: PageSectionService,
          useValue: service,
        },
      ],
    });
    const instance = fixture.componentInstance;

    expect(service.addSection).toHaveBeenCalledWith(instance);
    fixture.componentRef.destroy();
    expect(service.removeSection).toHaveBeenCalledWith(instance);
  });
});
