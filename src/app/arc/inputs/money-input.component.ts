import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/**
 * Arc Money Input — currency prefix, tabular formatting, and integer minor-unit (cents/Rappen) output.
 */
@Component({
  selector: 'arc-money-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcMoneyInputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <label class="label">{{ label() }}</label>
      }
      <div class="money-wrap" [class.invalid]="!!error()">
        <span class="currency">{{ currency() }}</span>
        <input
          type="text"
          inputmode="decimal"
          class="money-input"
          [attr.placeholder]="placeholder()"
          [disabled]="isDisabled()"
          [value]="displayText()"
          (focus)="onFocus()"
          (input)="onRawInput($event)"
          (blur)="onBlur()"
        />
      </div>
      @if (error()) {
        <span class="error">{{ error() }}</span>
      } @else if (hint()) {
        <span class="hint">{{ hint() }}</span>
      }
    </div>
  `,
  styles: [
    `
      .field {
        display: grid;
      }
      .label {
        margin-bottom: 6px;
        font-size: var(--text-sm);
        font-weight: 500;
      }
      .money-wrap {
        display: flex;
        align-items: center;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        transition: border-color var(--duration-fast) var(--ease-standard);
      }
      .money-wrap:focus-within {
        border-color: var(--accent);
      }
      .money-wrap.invalid {
        border-color: var(--danger);
      }
      .currency {
        padding: 0 var(--space-3);
        font-size: var(--text-xs);
        font-weight: 600;
        color: var(--text-muted);
        border-right: 1px solid var(--border);
      }
      .money-input {
        flex: 1;
        min-height: var(--control-height-md);
        padding: 0 var(--space-3);
        border: 0;
        background: transparent;
        color: var(--foreground);
        font: inherit;
        font-variant-numeric: tabular-nums;
        font-weight: 500;
        outline: none;
      }
      .hint,
      .error {
        padding-top: 6px;
        font-size: var(--text-xs);
      }
      .hint {
        color: var(--text-muted);
      }
      .error {
        color: var(--danger);
      }
    `,
  ],
})
export class ArcMoneyInputComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly currency = input<string>('USD');
  readonly placeholder = input<string>('0.00');
  readonly hint = input<string>('');
  readonly error = input<string>('');
  readonly disabled = input<boolean>(false);

  /** Integer minor units (e.g. 12500 = 125.00 USD). */
  readonly minorUnits = model<number>(0);

  readonly editing = signal<boolean>(false);
  private readonly rawDraft = signal<string>('');
  private readonly cvaDisabled = signal<boolean>(false);

  readonly displayText = computed(() => {
    if (this.editing()) return this.rawDraft();
    const major = this.minorUnits() / 100;
    return major.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  });

  private onChangeFn: (v: number) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  onFocus(): void {
    this.rawDraft.set((this.minorUnits() / 100).toFixed(2));
    this.editing.set(true);
  }

  onRawInput(event: Event): void {
    const raw = (event.target as HTMLInputElement).value;
    this.rawDraft.set(raw);
    const cleaned = raw.replace(/[^0-9.-]/g, '');
    const parsed = Number(cleaned);
    if (Number.isFinite(parsed)) {
      const units = Math.round(parsed * 100);
      this.minorUnits.set(units);
      this.onChangeFn(units);
    }
  }

  onBlur(): void {
    this.editing.set(false);
    this.rawDraft.set((this.minorUnits() / 100).toFixed(2));
    this.onTouchedFn();
  }

  writeValue(v: number | null): void {
    const units = typeof v === 'number' ? Math.round(v) : 0;
    this.minorUnits.set(units);
    this.rawDraft.set((units / 100).toFixed(2));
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
