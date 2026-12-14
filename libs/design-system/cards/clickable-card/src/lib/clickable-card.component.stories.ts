import { IconsModule } from '@hra-ui/design-system/icons';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { GridContainerComponent } from '../../../../content-templates/grid-container/src/lib/grid-container.component';
import { ClickableCardComponent } from './clickable-card.component';

const meta: Meta<ClickableCardComponent> = {
  title: 'Design System/Cards/Clickable Card',
  component: ClickableCardComponent,
  args: {
    appearance: 'outlined',
    eyebrow: 'App',
    label: 'ASCT+B Reporter',
    labelStyle: 'title-small',
    description: 'Explore relationships between anatomical structures, cell types, and biomarkers.',
    link: 'https://apps.humanatlas.io/asctb-reporter/',
    external: true,
    trailingIcon: undefined,
    trailingIconPosition: 'corner',
    level: 3,
  },
  argTypes: {
    appearance: {
      control: 'select',
      options: ['outlined', 'elevated', 'filled'],
    },
    labelStyle: {
      control: 'select',
      options: ['title-small', 'body-large-emphasized'],
    },
    trailingIconPosition: {
      control: 'select',
      options: ['corner', 'end'],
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
      [labelStyle]="labelStyle"
      [description]="description"
      [link]="link"
      [external]="external"
      [trailingIcon]="trailingIcon"
      [trailingIconPosition]="trailingIconPosition"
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
      'img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }',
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

export const CompactGrid: Story = {
  decorators: [moduleMetadata({ imports: [GridContainerComponent] })],
  render: (args) => ({
    props: args,
    template: `<hra-grid-container>
      <hra-clickable-card
        [appearance]="appearance"
        label="Data mirror hosted in Berlin, Germany"
        labelStyle="body-large-emphasized"
        link="https://humanatlas.bihealth.org/mirror/"
        external
        trailingIcon="open_in_new"
        trailingIconPosition="end"
      />
      <hra-clickable-card
        [appearance]="appearance"
        label="Data mirror hosted in Shanghai, China"
        labelStyle="body-large-emphasized"
        link="https://msdc.fudan.edu.cn/humanatlas-mirror"
        external
        trailingIcon="open_in_new"
        trailingIconPosition="end"
      />
    </hra-grid-container>`,
  }),
};

export const ProjectedSlots: Story = {
  render: (args) => ({
    props: args,
    styles: [':host { display: block; max-width: 25.5rem; }'],
    template: `<hra-clickable-card [appearance]="appearance" [link]="link" [external]="external">
      <span hraClickableCardEyebrow>Projected eyebrow</span>
      <span hraClickableCardTitle>Projected title</span>
      <span hraClickableCardSupportingText>Projected supporting text, in place of the description input.</span>
    </hra-clickable-card>`,
  }),
};
