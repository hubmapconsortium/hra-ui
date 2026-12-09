import { provideContentTemplateDefs } from '@hra-ui/cdk/content-template';
import { ButtonDef } from '@hra-ui/design-system/buttons/button';
import { ActionCardDef } from '@hra-ui/design-system/cards/action-card';
import { FlexContainerDef } from '@hra-ui/design-system/content-templates/flex-container';
import { GridContainerDef } from '@hra-ui/design-system/content-templates/grid-container';
import { ImageDef } from '@hra-ui/design-system/content-templates/image';
import { MarkdownDef } from '@hra-ui/design-system/content-templates/markdown';
import { applicationConfig, Meta, StoryObj } from '@storybook/angular';
import { AccordionComponent } from './accordion.component';

const meta: Meta<AccordionComponent> = {
  component: AccordionComponent,
  title: 'Design System/Content Templates/Accordion',
  args: {
    level: 3,
    panels: [
      {
        title: 'Visualizing symptom clusters',
        description: 'Sponsor: Health research lab',
        content: {
          component: 'Markdown',
          data: [
            'The goal of the project is to visualize how symptoms relate to each other and which groups of patients share them.',
            '**Data:** Survey responses from more than 1,000 participants, including symptom types, severity, and demographics.',
          ].join('\n\n'),
        },
      },
      {
        title: 'Mapping research funding over time',
        description: 'Sponsor: University library',
        content: {
          component: 'Markdown',
          data: 'The goal of the project is to show how research funding has shifted across fields and institutions over the past 20 years.',
        },
      },
      {
        title: 'Exploring a museum collection',
        description: 'Sponsor: Art museum',
        content: {
          component: 'Markdown',
          data: 'The goal of the project is to help visitors browse a large art collection by artist, period, and medium.',
        },
      },
    ],
  },
  decorators: [
    applicationConfig({
      providers: [
        provideContentTemplateDefs([
          ActionCardDef,
          ButtonDef,
          FlexContainerDef,
          GridContainerDef,
          ImageDef,
          MarkdownDef,
        ]),
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj<AccordionComponent>;

export const Default: Story = {};

export const WithDivider: Story = {
  args: {
    divider: true,
  },
};

export const MixedContent: Story = {
  args: {
    divider: true,
    panels: [
      {
        title: 'Panel with mixed content',
        description: 'Any content template can go in a panel',
        content: [
          {
            component: 'Markdown',
            data: 'Panels accept the same content templates as page sections, such as text, images, buttons, and cards.',
          },
          {
            component: 'Image',
            src: 'assets/ui-images/api.png',
            alt: 'Screenshot of the HRA API documentation',
          },
          {
            component: 'FlexContainer',
            columnGap: '1rem',
            content: [
              { component: 'Button', type: 'cta', label: 'Primary action', href: 'https://humanatlas.io' },
              { component: 'Button', label: 'Secondary action', href: 'https://humanatlas.io' },
            ],
          },
          {
            component: 'GridContainer',
            content: [
              { component: 'ActionCard', variant: 'outlined', tagline: 'First card', subtagline: 'Card description' },
              { component: 'ActionCard', variant: 'outlined', tagline: 'Second card', subtagline: 'Card description' },
            ],
          },
        ],
      },
    ],
  },
};

export const WithImages: Story = {
  args: {
    divider: true,
    panels: [
      {
        title: 'Visualizing symptom clusters',
        description: 'Sponsor: Health research lab',
        image: 'assets/ui-images/cell_population_graph.png',
        content: {
          component: 'Markdown',
          data: 'Header images are decorative: the title already names the panel, so screen readers skip them.',
        },
      },
      {
        title: 'Mapping research funding over time',
        description: 'Sponsor: University library',
        image: 'assets/ui-images/dashboard.png',
        content: {
          component: 'Markdown',
          data: 'The goal of the project is to show how research funding has shifted across fields and institutions over the past 20 years.',
        },
      },
    ],
  },
};
