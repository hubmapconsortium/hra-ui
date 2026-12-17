import { ChangeDetectionStrategy, Component, input, output, viewChild } from '@angular/core';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HraCommonModule } from '@hra-ui/common';

/**
 * Button to give users an option to delete their file if they upload the wrong file
 */
@Component({
  selector: 'hra-delete-file-button',
  imports: [HraCommonModule, MatButtonModule, MatIconModule],
  templateUrl: './delete-file-button.component.html',
  styleUrl: './delete-file-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeleteFileButtonComponent {
  /** File name */
  readonly fileName = input.required<string>();

  /** Cancels load */
  readonly cancelLoad = output<void>();

  /** Delete button */
  private readonly button = viewChild.required(MatIconButton);

  /** Moves keyboard focus to the delete button */
  focus(): void {
    this.button().focus();
  }
}
