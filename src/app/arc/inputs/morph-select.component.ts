import { Component, computed, input, model, signal } from '@angular/core';
import type { ArcSelectOption } from './select.component';

@Component({
  selector: 'arc-morph-select',
  standalone: true,
  template: `
    <div class="ms-wrap">
      @if (!open()) {
        <button type="button" class="pill-trigger" (click)="open.set(true)">
          <span class="dot" aria-hidden="true"></span>
          <span>{{ currentLabel() }}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      } @else {
        <div class="expanded-pill" role="radiogroup">
          @for (opt of options(); track opt.value) {
            <button
              type="button"
              role="radio"
              class="opt"
              [class.selected]="value() === opt.value"
              [attr.aria-checked]="value() === opt.value"
              (click)="pick(opt.value)"
            >
              {{ opt.label }}
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .pill-trigger,
      .expanded-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 32px;
        padding: 3px 10px;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        box-shadow: var(--shadow-resting);
      }
      .pill-trigger { cursor: pointer; }
      .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
      .expanded-pill { padding: 3px; gap: 2px; background: var(--surface-muted); }
      .opt {
        height: 26px;
        padding: 0 10px;
        border: 0;
        border-radius: var(--radius-pill);
        background: transparent;
        color: var(--text-secondary);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
      .opt.selected {
        background: var(--surface);
        color: var(--foreground);
        box-shadow: var(--shadow-resting);
      }
    `,
  ],
})
export class ArcMorphSelectComponent {
  readonly options = input.required<ReadonlyArray<ArcSelectOption>>();
  readonly value = model<string>('');
  readonly open = signal(false);

  readonly currentLabel = computed(
    () => this.options().find((o) => o.value === this.value())?.label ?? this.options()[0]?.label ?? 'Select',
  );

  pick(v: string): void {
    this.value.set(v);
    this.open.set(false);
  }
}
