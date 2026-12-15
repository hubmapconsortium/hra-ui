import { Meta, StoryObj } from '@storybook/angular';
import { CalloutComponent } from './callout.component';

const meta: Meta<CalloutComponent> = {
  component: CalloutComponent,
  title: 'Design System/Content Templates/Callout',
  args: {
    icon: 'info',
    description:
      'This page gives an overview of the app. See the [developer documentation](https://docs.humanatlas.io/dev/kg) to work with the data programmatically.',
  },
};

export default meta;
type Story = StoryObj<CalloutComponent>;

export const Default: Story = {};

export const CustomColors: Story = {
  args: {
    backgroundColor: '#fff4e5',
    textColor: '#4a2800',
    iconColor: '#8a5100',
    icon: 'lightbulb',
  },
};

export const NoBorder: Story = {
  args: {
    borderWidth: '0px',
  },
};
