import { provideHttpClient } from '@angular/common/http';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';

import { ControlsComponent } from './controls.component';

describe('ControlsComponent', () => {
  const providers = [provideHttpClient()];

  async function setup(inputs = { autoplay: true, playing: true }) {
    const result = await render(ControlsComponent, { providers, inputs });
    return result;
  }

  it('should create', async () => {
    await setup();

    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBe(3);
  });

  it('should render navigation buttons and pagination container', async () => {
    const { container } = await setup();

    expect(container.querySelector('mat-icon[fontIcon="chevron_left"]')).toBeInTheDocument();
    expect(container.querySelector('mat-icon[fontIcon="chevron_right"]')).toBeInTheDocument();
  });

  it('should hide the pause button without autoplay', async () => {
    await setup({ autoplay: false, playing: false });

    expect(screen.getAllByRole('button').length).toBe(2);
  });

  it('should toggle playing with the pause button', async () => {
    const { container, fixture } = await setup();
    expect(container.querySelector('mat-icon[fontIcon="pause"]')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Pause slideshow' }));
    expect(fixture.componentInstance.playing()).toBe(false);
    expect(container.querySelector('mat-icon[fontIcon="play_arrow"]')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Play slideshow' }));
    expect(fixture.componentInstance.playing()).toBe(true);
  });
});
