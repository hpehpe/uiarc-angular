import { Component, computed, input, model } from '@angular/core';

export interface ArcSegmentOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'arc-segmented-control',
  standalone: true,
  template: `
    <div
      class="seg-track"
      role="radiogroup"
      [attr.aria-label]="ariaLabel()"
      [style.--seg-count]="options().length"
      [style.--seg-index]="activeIndex()"
    >
      @if (activeIndex() >= 0) {
        <span class="seg-thumb" aria-hidden="true"></span>
      }
      @for (opt of options(); track opt.value; let i = $index) {
        <button
          type="button"
          role="radio"
          class="seg-btn"
          [attr.aria-checked]="value() === opt.value"
          [class.active]="value() === opt.value"
          [disabled]="opt.disabled"
          (click)="select(opt)"
          (keydown)="onKeydown($event, i)"
        >
          {{ opt.label }}
        </button>
      }
    </div>
  `,
  styles: [
    `
      .seg-track {
        position: relative;
        display: inline-grid;
        grid-template-columns: repeat(var(--seg-count, 2), minmax(0, 1fr));
        padding: 3px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface-muted);
        isolation: isolate;
      }
      .seg-thumb {
        position: absolute;
        z-index: 0;
        top: 3px;
        bottom: 3px;
        left: 3px;
        width: calc((100% - 6px) / var(--seg-count, 2));
        border: 1px solid var(--border);
        border-radius: calc(var(--radius-control) - 2px);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        transform: translateX(calc(var(--seg-index, 0) * 100%));
        transition: transform var(--duration-spring) var(--ease-spring);
      }
      .seg-btn {
        position: relative;
        z-index: 1;
        min-height: calc(var(--control-height-sm) - 2px);
        padding: 0 var(--space-3);
        border: 0;
        background: transparent;
        color: var(--text-secondary);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        transition: color var(--duration-fast) var(--ease-standard);
      }
      .seg-btn:hover:not(:disabled) {
        color: var(--foreground);
      }
      .seg-btn.active {
        color: var(--foreground);
      }
      .seg-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
    `,
  ],
})
export class ArcSegmentedControlComponent {
  readonly options = input.required<ReadonlyArray<ArcSegmentOption>>();
  readonly ariaLabel = input<string>('View switcher');
  readonly value = model<string>('');

  readonly activeIndex = computed(() =>
    this.options().findIndex((o) => o.value === this.value()),
  );

  select(opt: ArcSegmentOption): void {
    if (!opt.disabled) {
      this.value.set(opt.value);
    }
  }

  onKeydown(event: KeyboardEvent, index: number): void {
    const opts = this.options();
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      const next = opts[(index + 1) % opts.length];
      if (next && !next.disabled) this.value.set(next.value);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = opts[(index - 1 + opts.length) % opts.length];
      if (prev && !prev.disabled) this.value.set(prev.value);
    }
  }
}
