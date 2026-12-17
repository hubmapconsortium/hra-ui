import { render, screen } from '@testing-library/angular';
import { DeleteFileButtonComponent } from './delete-file-button.component';

describe('DeleteFileButtonComponent', () => {
  it('focuses the delete button', async () => {
    const { fixture } = await render(DeleteFileButtonComponent, { inputs: { fileName: 'nodes.csv' } });

    fixture.componentInstance.focus();
    expect(screen.getByRole('button', { name: 'Delete file' })).toHaveFocus();
  });
});
