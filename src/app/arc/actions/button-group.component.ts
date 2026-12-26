import { Component, input } from '@angular/core';

@Component({
  selector: 'arc-button-group',
  standalone: true,
  template: `
    <div class="btn-group" [class.vertical]="orientation() === 'vertical'" role="group" [attr.aria-label]="ariaLabel()">
      <ng-content />
    </div>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .btn-group {
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        padding: 3px;
        gap: 3px;
      }
      .btn-group.vertical { flex-direction: column; align-items: stretch; }
    `,
  ],
})
export class ArcButtonGroupComponent {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly ariaLabel = input<string>('Button group');
}
