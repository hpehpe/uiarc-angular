import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-number-field',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcNumberFieldComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <span class="label">{{ label() }}</span>
      }
      <div class="stepper" [class.at-limit]="limitHit()">
        <button
          type="button"
          class="step-btn"
          aria-label="Decrease"
          [disabled]="isDisabled() || value() <= min()"
          (click)="adjust(-step())"
        >
          −
        </button>
        <input
          type="number"
          class="num-input"
          [attr.min]="min()"
          [attr.max]="max()"
          [attr.step]="step()"
          [disabled]="isDisabled()"
          [value]="value()"
          (input)="onRawInput($event)"
        />
        <button
          type="button"
          class="step-btn"
          aria-label="Increase"
          [disabled]="isDisabled() || value() >= max()"
          (click)="adjust(step())"
        >
          +
        </button>
      </div>
      @if (unit()) {
        <span class="hint">{{ min() }}–{{ max() }} {{ unit() }}</span>
      }
    </div>
  `,
  styles: [
    `
      .field {
        display: inline-grid;
      }
      .label {
        margin-bottom: 6px;
        font-size: var(--text-sm);
        font-weight: 500;
      }
      .stepper {
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        overflow: hidden;
        transition: border-color var(--duration-fast) var(--ease-standard), transform var(--duration-instant) var(--ease-spring);
      }
      .stepper:focus-within {
        border-color: var(--accent);
      }
      .step-btn {
        width: 34px;
        min-height: var(--control-height-md);
        border: 0;
        background: transparent;
        color: var(--foreground);
        font-size: 16px;
        cursor: pointer;
        transition: background-color var(--duration-instant) var(--ease-standard);
      }
      .step-btn:hover:not(:disabled) {
        background: var(--surface-muted);
      }
      .step-btn:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }
      .num-input {
        width: 72px;
        border: 0;
        background: transparent;
        color: var(--foreground);
        text-align: center;
        font: inherit;
        font-variant-numeric: tabular-nums;
        font-weight: 500;
        outline: none;
        appearance: textfield;
      }
      .num-input::-webkit-inner-spin-button,
      .num-input::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
      .hint {
        padding-top: 4px;
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcNumberFieldComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly unit = input<string>('');
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly disabled = input<boolean>(false);

  readonly value = model<number>(0);
  readonly limitHit = signal<boolean>(false);
  private readonly cvaDisabled = signal<boolean>(false);

  private onChangeFn: (v: number) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  adjust(delta: number): void {
    const next = Math.min(this.max(), Math.max(this.min(), this.value() + delta));
    this.limitHit.set(next === this.min() || next === this.max());
    this.value.set(next);
    this.onChangeFn(next);
    this.onTouchedFn();
  }

  onRawInput(event: Event): void {
    const raw = Number((event.target as HTMLInputElement).value);
    if (!Number.isFinite(raw)) return;
    const clamped = Math.min(this.max(), Math.max(this.min(), raw));
    this.value.set(clamped);
    this.onChangeFn(clamped);
  }

  writeValue(v: number | null): void {
    this.value.set(typeof v === 'number' ? v : this.min());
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
