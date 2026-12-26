import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextPwId = 0;

@Component({
  selector: 'arc-password-field',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcPasswordFieldComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <label class="label" [attr.for]="inputId">{{ label() }}</label>
      }
      <div class="wrap">
        <input
          [id]="inputId"
          class="input"
          [attr.type]="revealed() ? 'text' : 'password'"
          [attr.placeholder]="placeholder()"
          [attr.aria-invalid]="error() ? 'true' : null"
          [disabled]="isDisabled()"
          [value]="value()"
          (input)="onInput($event)"
          (blur)="onBlur()"
        />
        <button
          type="button"
          class="reveal-btn"
          [attr.aria-label]="revealed() ? 'Hide password' : 'Show password'"
          (click)="revealed.set(!revealed())"
        >
          {{ revealed() ? 'Hide' : 'Show' }}
        </button>
      </div>

      @if (showStrength() && value().length > 0) {
        <div class="strength-wrap">
          <div class="bars">
            @for (idx of [1, 2, 3, 4]; track idx) {
              <span
                class="bar"
                [class.filled]="strength().score >= idx"
                [attr.data-level]="strength().level"
              ></span>
            }
          </div>
          <span class="strength-label" [attr.data-level]="strength().level">
            {{ strength().label }}
          </span>
        </div>
      }

      @if (error()) {
        <span class="error" role="alert">{{ error() }}</span>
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
      .wrap {
        position: relative;
        display: flex;
        align-items: center;
      }
      .input {
        width: 100%;
        min-height: var(--control-height-md);
        padding: 0 56px 0 var(--space-3);
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font: inherit;
        font-size: var(--text-field);
        outline: none;
        transition: border-color var(--duration-fast) var(--ease-standard);
      }
      .input:focus {
        border-color: var(--accent);
      }
      .input[aria-invalid='true'] {
        border-color: var(--danger);
      }
      .reveal-btn {
        position: absolute;
        right: 8px;
        border: 0;
        background: transparent;
        color: var(--text-secondary);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
        padding: 4px 6px;
        border-radius: 6px;
      }
      .reveal-btn:hover {
        background: var(--surface-muted);
        color: var(--foreground);
      }
      .strength-wrap {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        padding-top: 8px;
      }
      .bars {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 4px;
        flex: 1;
      }
      .bar {
        height: 4px;
        border-radius: var(--radius-pill);
        background: var(--control-track);
        transition: background-color var(--duration-standard) var(--ease-standard);
      }
      .bar.filled[data-level='weak'] {
        background: var(--danger);
      }
      .bar.filled[data-level='fair'] {
        background: var(--warning);
      }
      .bar.filled[data-level='good'],
      .bar.filled[data-level='strong'] {
        background: var(--success);
      }
      .strength-label {
        font-size: var(--text-xs);
        font-weight: 500;
        color: var(--text-secondary);
      }
      .error {
        padding-top: 6px;
        font-size: var(--text-xs);
        color: var(--danger);
      }
    `,
  ],
})
export class ArcPasswordFieldComponent implements ControlValueAccessor {
  readonly inputId = `arc-pw-${++nextPwId}`;
  readonly label = input<string>('Password');
  readonly placeholder = input<string>('Enter password');
  readonly error = input<string>('');
  readonly showStrength = input<boolean>(true);
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  readonly revealed = signal<boolean>(false);
  private readonly cvaDisabled = signal<boolean>(false);

  readonly strength = computed(() => {
    const v = this.value();
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v) || v.length >= 14) score++;
    const map = [
      { level: 'weak', label: 'Too short' },
      { level: 'weak', label: 'Weak' },
      { level: 'fair', label: 'Fair' },
      { level: 'good', label: 'Good' },
      { level: 'strong', label: 'Strong' },
    ];
    return { score, ...map[score]! };
  });

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  onInput(event: Event): void {
    const v = (event.target as HTMLInputElement).value;
    this.value.set(v);
    this.onChangeFn(v);
  }
  onBlur(): void {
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
