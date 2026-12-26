import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextInputId = 0;

@Component({
  selector: 'arc-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcInputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <label class="label" [attr.for]="inputId">
          {{ label() }}
          @if (required()) {
            <span class="req" aria-hidden="true">*</span>
          }
        </label>
      }
      <div class="control-wrap">
        <input
          [id]="inputId"
          class="input"
          [attr.type]="type()"
          [attr.placeholder]="placeholder()"
          [attr.aria-invalid]="error() ? 'true' : null"
          [disabled]="isDisabled()"
          [value]="value()"
          (input)="onInput($event)"
          (blur)="onBlur()"
        />
        @if (clearable() && value() && !isDisabled()) {
          <button type="button" class="clear-btn" aria-label="Clear" (click)="clear()">✕</button>
        }
      </div>
      @if (error()) {
        <span class="error" role="alert">{{ error() }}</span>
      } @else if (hint()) {
        <span class="description">{{ hint() }}</span>
      }
    </div>
  `,
  styles: [
    `
      .field {
        display: grid;
        min-width: 0;
      }
      .label {
        margin-bottom: 6px;
        color: var(--foreground);
        font-size: var(--text-sm);
        font-weight: 500;
        line-height: var(--leading-body);
      }
      .req {
        color: var(--danger);
        margin-left: 2px;
      }
      .control-wrap {
        position: relative;
        display: flex;
        align-items: center;
      }
      .input {
        width: 100%;
        min-height: var(--control-height-md);
        padding: 0 var(--space-3);
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font: inherit;
        font-size: var(--text-field);
        line-height: var(--leading-body);
        outline: none;
        transition: border-color var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard);
      }
      .input::placeholder {
        color: var(--text-muted);
      }
      .input:hover:not(:disabled, [aria-invalid='true']) {
        border-color: color-mix(in oklab, var(--text-muted) 70%, var(--border-strong));
      }
      .input:focus:not(:disabled, [aria-invalid='true']) {
        border-color: var(--accent);
      }
      .input[aria-invalid='true'] {
        border-color: var(--danger);
      }
      .input:disabled {
        cursor: not-allowed;
        opacity: 0.5;
        background: var(--surface-muted);
      }
      .clear-btn {
        position: absolute;
        right: 8px;
        border: 0;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
        font-size: 12px;
        padding: 4px;
      }
      .description,
      .error {
        display: block;
        padding-top: 6px;
        font-size: var(--text-xs);
        line-height: var(--leading-body);
      }
      .description {
        color: var(--text-muted);
      }
      .error {
        color: var(--danger);
      }
    `,
  ],
})
export class ArcInputComponent implements ControlValueAccessor {
  readonly inputId = `arc-input-${++nextInputId}`;
  readonly label = input<string>('');
  readonly placeholder = input<string>('');
  readonly hint = input<string>('');
  readonly error = input<string>('');
  readonly type = input<'text' | 'email' | 'url' | 'tel' | 'date' | 'time'>('text');
  readonly required = input<boolean>(false);
  readonly clearable = input<boolean>(false);
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  private readonly cvaDisabled = signal<boolean>(false);

  private onChangeFn: (val: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  onInput(event: Event): void {
    const v = (event.target as HTMLInputElement).value;
    this.value.set(v);
    this.onChangeFn(v);
  }

  clear(): void {
    this.value.set('');
    this.onChangeFn('');
  }

  onBlur(): void {
    this.onTouchedFn();
  }

  writeValue(val: string | null): void {
    this.value.set(val ?? '');
  }

  registerOnChange(fn: (val: string) => void): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}
