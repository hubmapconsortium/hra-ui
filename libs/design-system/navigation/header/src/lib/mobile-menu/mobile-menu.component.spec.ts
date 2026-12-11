import { render, screen } from '@testing-library/angular';
import { HUBMAP_MENU, MENUS } from '../static-data/parsed';
import { MobileMenuComponent } from './mobile-menu.component';

describe('MobileMenuComponent', () => {
  it('should render all menus', async () => {
    await render(MobileMenuComponent, {
      inputs: { hubmapMenu: HUBMAP_MENU, menus: MENUS },
    });

    for (const menu of MENUS) {
      if (menu.type === 'link') {
        screen.getByRole('link', { name: menu.label });
      } else {
        const group = menu.items.find((item) => item.type === 'group');
        screen.getByText(group?.label ?? '');
      }
    }

    screen.getByText(HUBMAP_MENU[0].label);
  });
});
