import { provideContentTemplateDefs } from '@hra-ui/cdk/content-template';
import { MarkdownDef } from '@hra-ui/design-system/content-templates/markdown';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { provideMarkdown } from 'ngx-markdown';
import { AccordionComponent } from './accordion.component';
import { AccordionPanel } from './types/accordion.schema';

describe('AccordionComponent', () => {
  const panels: AccordionPanel[] = [
    {
      title: 'First panel',
      description: 'First description',
      content: { component: 'Markdown', data: 'First body' },
    },
    {
      title: 'Second panel',
      content: [{ component: 'Markdown', data: 'Second body' }],
    },
  ];

  async function setup(level?: number, divider?: boolean) {
    return render(AccordionComponent, {
      inputs: { panels, level, divider },
      providers: [provideMarkdown(), provideContentTemplateDefs([MarkdownDef])],
    });
  }

  it('should render a header for each panel', async () => {
    await setup();
    expect(screen.getByRole('button', { name: /First panel/ })).toHaveTextContent('First description');
    expect(screen.getByRole('button', { name: /Second panel/ })).toBeInTheDocument();
  });

  it('should render projected content templates', async () => {
    await setup();
    expect(screen.getByText('First body')).toBeInTheDocument();
    expect(screen.getByText('Second body')).toBeInTheDocument();
  });

  it('should wrap headers in headings when a level is set', async () => {
    await setup(3);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
  });

  it('should not render headings when no level is set', async () => {
    await setup();
    expect(screen.queryAllByRole('heading')).toHaveLength(0);
  });

  it('should show a divider in each panel when enabled', async () => {
    await setup(undefined, true);
    expect(screen.getAllByRole('separator', { hidden: true })).toHaveLength(2);
  });

  it('should show a decorative image in headers that set one', async () => {
    const { container } = await render(AccordionComponent, {
      inputs: { panels: [{ ...panels[0], image: 'assets/thumbnail.webp' }, panels[1]] },
      providers: [provideMarkdown(), provideContentTemplateDefs([MarkdownDef])],
    });
    const images = container.querySelectorAll('mat-expansion-panel-header img');
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute('alt', '');
    expect(screen.getByRole('button', { name: /First panel/ })).toHaveClass('with-image');
  });

  it('should not show dividers by default', async () => {
    await setup();
    expect(screen.queryAllByRole('separator', { hidden: true })).toHaveLength(0);
  });

  it('should allow several panels to be open at once', async () => {
    const user = userEvent.setup();
    await setup();
    const first = screen.getByRole('button', { name: /First panel/ });
    const second = screen.getByRole('button', { name: /Second panel/ });

    await user.click(first);
    await user.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'true');
  });
});
