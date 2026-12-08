import { provideContentTemplateDefs } from '@hra-ui/cdk/content-template';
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
      providers: [provideContentTemplateDefs([MarkdownDef])],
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
