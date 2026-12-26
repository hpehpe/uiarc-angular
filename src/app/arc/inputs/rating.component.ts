import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-rating',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcRatingComponent),
      multi: true,
    },
  ],
  template: `
    <div class="rating" role="radiogroup" [attr.aria-label]="ariaLabel()" (mouseleave)="hovered.set(null)">
      @for (star of stars(); track star) {
        <button
          type="button"
          role="radio"
          class="star"
          [class.filled]="star <= activeLevel()"
          [disabled]="isDisabled()"
          [attr.aria-checked]="value() === star"
          [attr.aria-label]="star + ' out of ' + max()"
          (mouseenter)="hovered.set(star)"
          (click)="rate(star)"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d="M9 1.8L11.2 6.25L16.1 6.96L12.55 10.42L13.39 15.3L9 13L4.61 15.3L5.45 10.42L1.9 6.96L6.8 6.25L9 1.8Z"
              [attr.fill]="star <= activeLevel() ? 'currentColor' : 'none'"
              stroke="currentColor"
              stroke-width="1.35"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      }
      @if (showValue()) {
        <span class="score">{{ value() }}/{{ max() }}</span>
      }
    </div>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .rating { display: inline-flex; align-items: center; gap: 3px; }
      .star {
        display: grid;
        place-items: center;
        padding: 2px;
        border: 0;
        background: transparent;
        color: var(--border-strong);
        cursor: pointer;
        transition: color var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .star:hover:not(:disabled) { transform: scale(1.12); }
      .star.filled { color: var(--warning); }
      .star:disabled { opacity: 0.5; cursor: not-allowed; }
      .score {
        margin-left: 6px;
        font-family: var(--font-body);
        font-size: var(--text-xs);
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
      }
    `,
  ],
})
export class ArcRatingComponent implements ControlValueAccessor {
  readonly max = input<number>(5);
  readonly ariaLabel = input<string>('Rating');
  readonly showValue = input<boolean>(true);
  readonly disabled = input<boolean>(false);

  readonly value = model<number>(0);
  readonly hovered = signal<number | null>(null);
  private readonly cvaDisabled = signal(false);

  private onChangeFn: (v: number) => void = () => {};
  private onTouchedFn: () => void = () => {};

  readonly stars = computed(() => Array.from({ length: Math.max(1, this.max()) }, (_, i) => i + 1));
  readonly activeLevel = computed(() => this.hovered() ?? this.value());

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  rate(star: number): void {
    if (this.isDisabled()) return;
    this.value.set(star);
    this.onChangeFn(star);
    this.onTouchedFn();
  }

  writeValue(v: number | null): void {
    this.value.set(typeof v === 'number' ? v : 0);
  }
  registerOnChange(fn: (v: number) => void): void {
    this.onChangeFn = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }
  setDisabledState(d: boolean): void {
    this.cvaDisabled.set(d);
  }
}
