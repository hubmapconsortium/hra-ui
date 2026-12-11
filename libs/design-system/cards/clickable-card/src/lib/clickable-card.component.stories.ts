import { IconsModule } from '@hra-ui/design-system/icons';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { ClickableCardComponent } from './clickable-card.component';

const meta: Meta<ClickableCardComponent> = {
  title: 'Design System/Cards/Clickable Card',
  component: ClickableCardComponent,
  args: {
    appearance: 'outlined',
    eyebrow: 'App',
    label: 'ASCT+B Reporter',
    description: 'Explore relationships between anatomical structures, cell types, and biomarkers.',
    link: 'https://apps.humanatlas.io/asctb-reporter/',
    external: true,
    trailingIcon: undefined,
    level: 3,
  },
  argTypes: {
    appearance: {
      control: 'select',
      options: ['outlined', 'elevated', 'filled'],
    },
  },
  decorators: [
    moduleMetadata({
      imports: [IconsModule],
    }),
  ],
  render: (args) => ({
    props: args,
    styles: [':host { display: block; max-width: 25.5rem; }'],
    template: `<hra-clickable-card
      [appearance]="appearance"
      [eyebrow]="eyebrow"
      [label]="label"
      [description]="description"
      [link]="link"
      [external]="external"
      [trailingIcon]="trailingIcon"
      [level]="level"
    >
      <hra-icon hraClickableCardMedia svgIcon="product:asctb-reporter" style="width: 3rem; height: 3rem" />
    </hra-clickable-card>`,
  }),
};
export default meta;
type Story = StoryObj<ClickableCardComponent>;

export const Outlined: Story = {};

export const Elevated: Story = {
  args: { appearance: 'elevated' },
};

export const Filled: Story = {
  args: { appearance: 'filled' },
};

export const WithArrow: Story = {
  args: { trailingIcon: 'arrow_right_alt' },
};

export const LabelOnly: Story = {
  render: (args) => ({
    props: args,
    styles: [':host { display: block; max-width: 25.5rem; }'],
    template: `<hra-clickable-card [label]="label" [link]="link" [external]="external" />`,
  }),
};

export const ImageMedia: Story = {
  render: (args) => ({
    props: args,
    styles: [
      ':host { display: block; max-width: 25.5rem; }',
      'img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 0.5rem; }',
    ],
    template: `<hra-clickable-card
      [appearance]="appearance"
      [eyebrow]="eyebrow"
      [label]="label"
      [description]="description"
      [link]="link"
      [external]="external"
    >
      <img hraClickableCardMedia alt="" src="assets/ui-images/placeholder.png" />
      <p style="margin: 0">Free content after the fixed slots.</p>
    </hra-clickable-card>`,
  }),
};
