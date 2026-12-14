import { Meta, StoryObj } from '@storybook/angular';
import { HeaderComponent } from './header.component';

const meta: Meta<HeaderComponent> = {
  component: HeaderComponent,
  title: 'Design System/Navigation/Header',
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/BCEJn9KCIbBJ5MzqnojKQp/HRA-Components?node-id=0-1',
    },
    layout: 'fullscreen',
  },
  args: {
    cta: {
      action: 'Click Me!',
      description: 'The cta description goes here:',
      url: 'https://example.com',
    },
    breadcrumbs: [{ name: 'path' }, { name: 'to' }, { name: 'current' }, { name: 'page' }],
    progress: false,
  },
  argTypes: {
    navigationPosition: {
      control: 'inline-radio',
      options: ['start', 'end'],
    },
  },
};

export default meta;
type Story = StoryObj<HeaderComponent>;

export const Primary: Story = {};

/** Below 960px, the categories move into the menu button's menu */
export const Mobile: Story = {
  globals: {
    viewport: { value: 'mobile2', isRotated: false },
  },
};
