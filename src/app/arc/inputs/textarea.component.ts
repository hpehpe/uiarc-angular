import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextTextareaId = 0;

@Component({
  selector: 'arc-textarea',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcTextareaComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <div class="label-row">
          <label class="label" [attr.for]="textareaId">{{ label() }}</label>
          @if (maxLength()) {
            <span class="count">{{ value().length }}/{{ maxLength() }}</span>
          }
        </div>
      }
      <textarea
        [id]="textareaId"
        class="textarea"
        [attr.rows]="rows()"
        [attr.placeholder]="placeholder()"
        [attr.maxlength]="maxLength()"
        [attr.aria-invalid]="error() ? 'true' : null"
        [disabled]="isDisabled()"
        [value]="value()"
        (input)="onInput($event)"
        (blur)="onBlur()"
      ></textarea>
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
      .label-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 6px;
      }
      .label {
        color: var(--foreground);
        font-size: var(--text-sm);
        font-weight: 500;
      }
      .count {
        font-size: var(--text-xs);
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
      }
      .textarea {
        width: 100%;
        padding: var(--space-2) var(--space-3);
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font: inherit;
        font-size: var(--text-field);
        line-height: var(--leading-body);
        resize: vertical;
        outline: none;
        transition: border-color var(--duration-fast) var(--ease-standard);
      }
      .textarea:focus:not(:disabled, [aria-invalid='true']) {
        border-color: var(--accent);
      }
      .textarea[aria-invalid='true'] {
        border-color: var(--danger);
      }
      .textarea:disabled {
        opacity: 0.5;
        background: var(--surface-muted);
        cursor: not-allowed;
      }
      .description,
      .error {
        padding-top: 6px;
        font-size: var(--text-xs);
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
export class ArcTextareaComponent implements ControlValueAccessor {
  readonly textareaId = `arc-ta-${++nextTextareaId}`;
  readonly label = input<string>('');
  readonly placeholder = input<string>('');
  readonly hint = input<string>('');
  readonly error = input<string>('');
  readonly rows = input<number>(3);
  readonly maxLength = input<number | null>(null);
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  private readonly cvaDisabled = signal<boolean>(false);

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  onInput(event: Event): void {
    const v = (event.target as HTMLTextAreaElement).value;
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
