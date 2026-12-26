import { Component, input, model } from '@angular/core';

export interface ArcToggleOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'arc-toggle-group',
  standalone: true,
  template: `
    <div class="tg" role="group" [attr.aria-label]="ariaLabel()">
      @for (opt of options(); track opt.value) {
        <button
          type="button"
          class="tg-btn"
          [class.active]="isSelected(opt.value)"
          [disabled]="opt.disabled"
          [attr.aria-pressed]="isSelected(opt.value)"
          (click)="toggle(opt.value)"
        >
          {{ opt.label }}
        </button>
      }
    </div>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .tg {
        display: inline-flex;
        padding: 3px;
        gap: 2px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface-muted);
      }
      .tg-btn {
        height: 28px;
        padding: 0 11px;
        border: 0;
        border-radius: calc(var(--radius-control) - 4px);
        background: transparent;
        color: var(--text-secondary);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
        transition: all var(--duration-fast) var(--ease-standard);
      }
      .tg-btn:hover:not(:disabled) { color: var(--foreground); }
      .tg-btn.active {
        background: var(--surface);
        color: var(--foreground);
        box-shadow: var(--shadow-resting);
      }
    `,
  ],
})
export class ArcToggleGroupComponent {
  readonly options = input.required<ReadonlyArray<ArcToggleOption>>();
  readonly multiple = input<boolean>(false);
  readonly ariaLabel = input<string>('Toggle group');
  readonly selected = model<string[]>([]);

  isSelected(v: string): boolean {
    return this.selected().includes(v);
  }

  toggle(v: string): void {
    if (this.multiple()) {
      this.selected.update((list) =>
        list.includes(v) ? list.filter((x) => x !== v) : [...list, v],
      );
    } else {
      this.selected.set([v]);
    }
  }
}
