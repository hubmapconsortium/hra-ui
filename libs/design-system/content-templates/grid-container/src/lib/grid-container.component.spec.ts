import { render } from '@testing-library/angular';
import { GridContainerComponent } from './grid-container.component';

describe('GridContainerComponent', () => {
  it('should render', async () => {
    const promise = render(GridContainerComponent);
    await expect(promise).resolves.toBeTruthy();
  });

  it('should not cap columns by default', async () => {
    const { fixture } = await render(GridContainerComponent);
    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList).not.toContain('max-columns');
    expect(host.style.getPropertyValue('--hra-grid-container-max-columns')).toBe('');
  });

  it('should cap columns when maxColumns is set', async () => {
    const { fixture } = await render(GridContainerComponent, { inputs: { maxColumns: 4 } });
    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList).toContain('max-columns');
    expect(host.style.getPropertyValue('--hra-grid-container-max-columns')).toBe('4');
  });

  it('should bind itemMinWidth and gap to custom properties', async () => {
    const { fixture } = await render(GridContainerComponent, { inputs: { itemMinWidth: '20rem', gap: '2rem' } });
    const host = fixture.nativeElement as HTMLElement;
    expect(host.style.getPropertyValue('--hra-grid-container-item-min-width')).toBe('20rem');
    expect(host.style.getPropertyValue('--hra-grid-container-gap')).toBe('2rem');
  });
});
