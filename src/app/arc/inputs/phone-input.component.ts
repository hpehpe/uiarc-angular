import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface ArcDialCountry {
  code: string;
  dial: string;
  label: string;
}

const DEFAULT_COUNTRIES: ReadonlyArray<ArcDialCountry> = [
  { code: 'VG', dial: '+1-284', label: 'BVI (+1-284)' },
  { code: 'KY', dial: '+1-345', label: 'Cayman (+1-345)' },
  { code: 'BS', dial: '+1-242', label: 'Bahamas (+1-242)' },
  { code: 'TT', dial: '+1-868', label: 'Trinidad (+1-868)' },
  { code: 'US', dial: '+1', label: 'US / CA (+1)' },
  { code: 'GB', dial: '+44', label: 'UK (+44)' },
  { code: 'CH', dial: '+41', label: 'Switzerland (+41)' },
  { code: 'SE', dial: '+46', label: 'Sweden (+46)' },
];

@Component({
  selector: 'arc-phone-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcPhoneInputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <label class="label">{{ label() }}</label>
      }
      <div class="wrap" [class.disabled]="isDisabled()">
        <select
          class="country-select"
          [disabled]="isDisabled()"
          [value]="dialCode()"
          aria-label="Country dial code"
          (change)="onCountryChange($event)"
        >
          @for (c of countries(); track c.code) {
            <option [value]="c.dial">{{ c.code }} {{ c.dial }}</option>
          }
        </select>
        <input
          type="tel"
          class="num-input"
          [disabled]="isDisabled()"
          [placeholder]="placeholder()"
          [value]="localNumber()"
          (input)="onNumberInput($event)"
          (blur)="onBlur()"
        />
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .field {
        display: grid;
      }
      .label {
        margin-bottom: 6px;
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--foreground);
      }
      .wrap {
        display: flex;
        align-items: center;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        overflow: hidden;
        transition: border-color var(--duration-fast) var(--ease-standard);
      }
      .wrap:focus-within {
        border-color: var(--accent);
      }
      .wrap.disabled {
        opacity: 0.55;
        background: var(--surface-muted);
      }
      .country-select {
        height: var(--control-height-md);
        padding: 0 8px 0 10px;
        border: 0;
        border-right: 1px solid var(--border);
        background: var(--surface-muted);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        outline: none;
      }
      .num-input {
        flex: 1;
        min-width: 0;
        height: var(--control-height-md);
        padding: 0 12px;
        border: 0;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-variant-numeric: tabular-nums;
        outline: none;
      }
    `,
  ],
})
export class ArcPhoneInputComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly placeholder = input<string>('555 0199');
  readonly countries = input<ReadonlyArray<ArcDialCountry>>(DEFAULT_COUNTRIES);
  readonly disabled = input<boolean>(false);

  /** Full E.164-like phone string, e.g. "+1-284 494 1234". */
  readonly value = model<string>('');

  readonly dialCode = signal('+1-284');
  readonly localNumber = signal('');
  private readonly cvaDisabled = signal(false);

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  onCountryChange(event: Event): void {
    this.dialCode.set((event.target as HTMLSelectElement).value);
    this.emitCombined();
  }

  onNumberInput(event: Event): void {
    const cleaned = (event.target as HTMLInputElement).value.replace(/[^0-9\s-]/g, '');
    this.localNumber.set(cleaned);
    this.emitCombined();
  }

  onBlur(): void {
    this.onTouchedFn();
  }

  private emitCombined(): void {
    const num = this.localNumber().trim();
    const combined = num ? `${this.dialCode()} ${num}` : '';
    this.value.set(combined);
    this.onChangeFn(combined);
  }

  writeValue(v: string | null): void {
    const raw = (v ?? '').trim();
    this.value.set(raw);
    const match = this.countries().find((c) => raw.startsWith(c.dial));
    if (match) {
      this.dialCode.set(match.dial);
      this.localNumber.set(raw.slice(match.dial.length).trim());
    } else {
      this.localNumber.set(raw);
    }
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
