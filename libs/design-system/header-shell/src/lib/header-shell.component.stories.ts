import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { HeaderShellComponent } from './header-shell.component';

const meta: Meta<HeaderShellComponent> = {
  component: HeaderShellComponent,
  title: 'Design System/Header Shell',
  decorators: [moduleMetadata({ imports: [MatButtonModule, MatIconModule, MatTooltipModule] })],
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    progress: false,
  },
};

export default meta;
type Story = StoryObj<HeaderShellComponent>;

export const Default: Story = {};

export const SmallScreen: Story = {
  globals: {
    viewport: { value: 'mobile1', isRotated: false },
  },
};

export const AppsMenuOpen: Story = {
  args: {
    appsMenuExpanded: true,
  },
};

export const WithActions: Story = {
  render: (args) => ({
    props: args,
    template: `
      <hra-header-shell>
        <a matIconButton matTooltip="Upload and visualize data" aria-label="Upload and visualize data" href="#">
          <mat-icon>upload</mat-icon>
        </a>
        <button matIconButton matTooltip="Theme" aria-label="Theme" type="button">
          <mat-icon>contrast</mat-icon>
        </button>
        <button matIconButton matTooltip="Help" aria-label="Help" type="button">
          <mat-icon>help</mat-icon>
        </button>
      </hra-header-shell>
    `,
  }),
};

export const WithCtaBreadcrumbsAndProgress: Story = {
  args: {
    cta: {
      action: 'Learn more',
      description: '11th Release (v2.5) has arrived!',
      url: 'https://humanatlas.io/release-notes/v2.5',
    },
    breadcrumbs: [
      { name: 'Apps', route: 'https://apps.humanatlas.io/' },
      { name: 'Cell Distance Explorer', route: '/' },
      { name: 'Create' },
    ],
    progress: true,
  },
};
