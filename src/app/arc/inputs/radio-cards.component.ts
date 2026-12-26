import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface ArcRadioCardOption {
  value: string;
  title: string;
  description?: string;
  price?: string;
  badge?: string;
  disabled?: boolean;
}

@Component({
  selector: 'arc-radio-cards',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcRadioCardsComponent),
      multi: true,
    },
  ],
  template: `
    <div class="grid" role="radiogroup" [attr.aria-label]="ariaLabel()">
      @for (opt of options(); track opt.value) {
        <button
          type="button"
          role="radio"
          class="rcard"
          [class.selected]="value() === opt.value"
          [attr.aria-checked]="value() === opt.value"
          [disabled]="opt.disabled || isDisabled()"
          (click)="choose(opt)"
        >
          <div class="rcard-top">
            <span class="radio-ring" aria-hidden="true">
              @if (value() === opt.value) {
                <span class="radio-dot"></span>
              }
            </span>
            <div class="rcard-head">
              <strong>{{ opt.title }}</strong>
              @if (opt.badge) {
                <span class="v2-badge" data-tone="blue">{{ opt.badge }}</span>
              }
            </div>
            @if (opt.price) {
              <span class="price">{{ opt.price }}</span>
            }
          </div>
          @if (opt.description) {
            <p class="desc">{{ opt.description }}</p>
          }
        </button>
      }
    </div>
  `,
  styles: [
    `
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        gap: var(--space-3);
      }
      .rcard {
        position: relative;
        text-align: left;
        padding: var(--space-4);
        border: 1.5px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        color: var(--foreground);
        font: inherit;
        cursor: pointer;
        transition: border-color var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .rcard:hover:not(:disabled) {
        border-color: var(--border-strong);
      }
      .rcard:active:not(:disabled) {
        transform: scale(0.99);
      }
      .rcard.selected {
        border-color: var(--accent);
        background: var(--accent-soft);
      }
      .rcard-top {
        display: flex;
        align-items: center;
        gap: var(--space-2);
      }
      .radio-ring {
        width: 17px;
        height: 17px;
        flex: none;
        border-radius: 50%;
        border: 1.5px solid var(--border-strong);
        display: grid;
        place-items: center;
      }
      .rcard.selected .radio-ring {
        border-color: var(--accent);
      }
      .radio-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--accent);
      }
      .rcard-head {
        display: flex;
        align-items: center;
        gap: 6px;
        flex: 1;
        font-size: var(--text-sm);
      }
      .price {
        font-size: var(--text-sm);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .desc {
        margin: 8px 0 0 25px;
        font-size: var(--text-xs);
        color: var(--text-secondary);
      }
    `,
  ],
})
export class ArcRadioCardsComponent implements ControlValueAccessor {
  readonly options = input.required<ReadonlyArray<ArcRadioCardOption>>();
  readonly ariaLabel = input<string>('Options');
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  private readonly cvaDisabled = signal<boolean>(false);

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  choose(opt: ArcRadioCardOption): void {
    if (opt.disabled || this.isDisabled()) return;
    this.value.set(opt.value);
    this.onChangeFn(opt.value);
    this.onTouchedFn();
  }

  writeValue(v: string | null): void {
    this.value.set(v ?? '');
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChangeFn = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }
  setDisabledState(d: boolean): void {
    this.cvaDisabled.set(d);
  }
}
