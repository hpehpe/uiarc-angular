import { Component, input, output } from '@angular/core';

@Component({
  selector: 'arc-floating-button-group',
  standalone: true,
  template: `
    @if (visible()) {
      <div class="float-bar" role="toolbar" [attr.aria-label]="ariaLabel()">
        @if (count() !== null) {
          <span class="count">{{ count() }} selected</span>
          <span class="sep" aria-hidden="true"></span>
        }
        <div class="slots">
          <ng-content />
        </div>
        @if (dismissible()) {
          <button type="button" class="dismiss" aria-label="Clear selection" (click)="dismissed.emit()">×</button>
        }
      </div>
    }
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .float-bar {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 10px 6px 14px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-pill);
        background: var(--surface-raised);
        box-shadow: var(--shadow-floating);
        font-family: var(--font-body);
      }
      .count { font-size: var(--text-xs); font-weight: 600; color: var(--foreground); font-variant-numeric: tabular-nums; }
      .sep { width: 1px; height: 18px; background: var(--border); }
      .slots { display: inline-flex; align-items: center; gap: 6px; }
      .dismiss {
        display: grid;
        place-items: center;
        width: 24px;
        height: 24px;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--text-muted);
        font-size: 15px;
        cursor: pointer;
      }
      .dismiss:hover { background: var(--surface-muted); color: var(--foreground); }
    `,
  ],
})
export class ArcFloatingButtonGroupComponent {
  readonly visible = input<boolean>(true);
  readonly count = input<number | null>(null);
  readonly dismissible = input<boolean>(true);
  readonly ariaLabel = input<string>('Bulk actions');
  readonly dismissed = output<void>();
}
