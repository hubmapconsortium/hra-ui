import { Meta, StoryObj } from '@storybook/angular';
import { GridContainerComponent } from './grid-container.component';

interface GridContainerStoryArgs {
  itemMinWidth?: string;
  maxColumns?: number;
  gap?: string;
  itemCount: number;
}

const ITEM_STYLES = [
  '.item { width: 100%; box-sizing: border-box; padding: 1.5rem; border: 1px solid var(--mat-sys-outline-variant); border-radius: 0.5rem; font: var(--mat-sys-body-large); }',
  'h2 { font: var(--mat-sys-title-medium); margin: 2rem 0 1rem; }',
];

const meta: Meta<GridContainerStoryArgs> = {
  title: 'Design System/Content Templates/Grid Container',
  args: {
    itemCount: 3,
  },
  argTypes: {
    itemMinWidth: { control: 'text' },
    maxColumns: { control: { type: 'number', min: 1 } },
    gap: { control: 'text' },
    itemCount: { control: { type: 'number', min: 1 } },
  },
  render: (args) => ({
    props: { ...args, items: Array.from({ length: args.itemCount }, (_, index) => index + 1) },
    moduleMetadata: { imports: [GridContainerComponent] },
    template: `
      <hra-grid-container [itemMinWidth]="itemMinWidth" [maxColumns]="maxColumns" [gap]="gap">
        @for (item of items; track item) {
          <div class="item">Item {{ item }}</div>
        }
      </hra-grid-container>
    `,
    styles: ITEM_STYLES,
  }),
};

export default meta;
type Story = StoryObj<GridContainerStoryArgs>;

export const Default: Story = {};

export const MaxColumns: Story = {
  args: {
    maxColumns: 4,
  },
};

export const AlignedSections: Story = {
  args: {
    maxColumns: 4,
  },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [GridContainerComponent] },
    template: `
      <h2>HRA data access</h2>
      <hra-grid-container [maxColumns]="maxColumns">
        @for (item of [1, 2, 3, 4, 5, 6, 7]; track item) {
          <div class="item">Item {{ item }}</div>
        }
      </hra-grid-container>
      <h2>Data mirrors</h2>
      <hra-grid-container [maxColumns]="maxColumns">
        @for (item of [1, 2, 3]; track item) {
          <div class="item">Item {{ item }}</div>
        }
      </hra-grid-container>
    `,
    styles: ITEM_STYLES,
  }),
};

export const CustomGap: Story = {
  args: {
    gap: '3rem',
  },
};
