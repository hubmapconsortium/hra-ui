import { coerceArray } from '@angular/cdk/coercion';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { ContentTemplateOutletDirective } from '@hra-ui/cdk/content-template';
import { HraCommonModule } from '@hra-ui/common';
import { AccordionPanel } from './types/accordion.schema';

/**
 * Expansion panels with a title, an optional description and projected content.
 * Several panels can be open at once.
 */
@Component({
  selector: 'hra-accordion',
  imports: [HraCommonModule, ContentTemplateOutletDirective, MatDividerModule, MatExpansionModule],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionComponent {
  /** Panels to display */
  readonly panels = input.required<AccordionPanel[]>();

  /** Heading level for the panel headers. Headers are not headings when unset */
  readonly level = input<number>();

  /** Whether to show a divider between each panel header and its content */
  readonly divider = input(false, { transform: booleanAttribute });

  /** Panels with their content coerced to arrays */
  protected readonly panelsWithContent = computed(() =>
    this.panels().map((panel) => ({ ...panel, content: coerceArray(panel.content) })),
  );
}
