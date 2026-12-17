import { render } from '@testing-library/angular';
import { screen } from '@testing-library/dom';
import { HUBMAP_MENU, MENUS } from '../static-data/parsed';
import { Menu } from '../types/menus.schema';
import { DesktopMenuComponent } from './desktop-menu.component';

describe('DesktopMenuComponent', () => {
  it('should render a hubmap menu', async () => {
    await render(DesktopMenuComponent, {
      inputs: { menu: HUBMAP_MENU },
    });

    const item = HUBMAP_MENU[0].items[0];
    screen.getByText(item.label);
  });

  it('should render a menu', async () => {
    const menu = MENUS[0] as Menu;
    await render(DesktopMenuComponent, {
      inputs: { menu },
    });

    const group = menu.items.find((item) => item.type === 'group');
    screen.getByText(group?.label ?? '');
  });
});
