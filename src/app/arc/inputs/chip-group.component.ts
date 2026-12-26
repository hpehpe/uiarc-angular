import { Component, input, model } from '@angular/core';

export interface ArcChipOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'arc-chip-group',
  standalone: true,
  template: `
    <div class="chip-group" role="group" [attr.aria-label]="ariaLabel()">
      @for (opt of options(); track opt.value) {
        <button
          type="button"
          class="chip"
          [class.selected]="isSelected(opt.value)"
          [disabled]="opt.disabled || disabled()"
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
      :host {
        display: block;
      }
      .chip-group {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        height: 30px;
        padding: 0 12px;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        color: var(--text-secondary);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
        transition: all var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .chip:hover:not(:disabled) {
        border-color: var(--border-strong);
        color: var(--foreground);
      }
      .chip:active:not(:disabled) {
        transform: scale(0.96);
      }
      .chip.selected {
        border-color: var(--accent);
        background: var(--accent);
        color: var(--accent-foreground);
      }
      .chip:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
    `,
  ],
})
export class ArcChipGroupComponent {
  readonly options = input.required<ReadonlyArray<ArcChipOption>>();
  readonly multiple = input<boolean>(true);
  readonly disabled = input<boolean>(false);
  readonly ariaLabel = input<string>('Options');

  readonly selected = model<string[]>([]);

  isSelected(value: string): boolean {
    return this.selected().includes(value);
  }

  toggle(value: string): void {
    if (this.multiple()) {
      this.selected.update((cur) =>
        cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value],
      );
    } else {
      this.selected.set(this.isSelected(value) ? [] : [value]);
    }
  }
}
