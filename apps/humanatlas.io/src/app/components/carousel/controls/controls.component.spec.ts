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
    await setup();

    const prevIcon = screen.getByText('chevron_left');
    const nextIcon = screen.getByText('chevron_right');
    expect(prevIcon).toBeInTheDocument();
    expect(nextIcon).toBeInTheDocument();
  });

  it('should hide the pause button without autoplay', async () => {
    await setup({ autoplay: false, playing: false });

    expect(screen.getAllByRole('button').length).toBe(2);
  });

  it('should toggle playing with the pause button', async () => {
    const { fixture } = await setup();
    expect(screen.getByText('pause')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Pause slideshow' }));
    expect(fixture.componentInstance.playing()).toBe(false);
    expect(screen.getByText('play_arrow')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Play slideshow' }));
    expect(fixture.componentInstance.playing()).toBe(true);
  });
});
