import { render, screen } from '@testing-library/angular';
import { MENUS } from '../static-data/parsed';
import { Menu } from '../types/menus.schema';
import { MenuContentComponent } from './menu-content.component';

describe('MenuContentComponent', () => {
  it('should render', async () => {
    const menu = MENUS[0] as Menu;
    await render(MenuContentComponent, {
      inputs: { variant: 'desktop', menu },
    });

    const group = menu.items.find((item) => item.type === 'group');
    screen.getByText(group?.label ?? '');
  });
});
