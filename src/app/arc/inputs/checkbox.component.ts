import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-checkbox',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcCheckboxComponent),
      multi: true,
    },
  ],
  template: `
    <label class="cb-row" [class.disabled]="isDisabled()">
      <button
        type="button"
        role="checkbox"
        class="box"
        [attr.aria-checked]="indeterminate() ? 'mixed' : checked()"
        [attr.data-state]="indeterminate() ? 'indeterminate' : checked() ? 'checked' : 'unchecked'"
        [disabled]="isDisabled()"
        (click)="toggle()"
      >
        @if (indeterminate()) {
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <line x1="2.5" y1="6" x2="9.5" y2="6" />
          </svg>
        } @else if (checked()) {
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="2.2 6.4 4.8 9 9.8 3.2" />
          </svg>
        }
      </button>
      @if (label()) {
        <span class="label-text">
          <span>{{ label() }}</span>
          @if (description()) {
            <small class="desc">{{ description() }}</small>
          }
        </span>
      }
    </label>
  `,
  styles: [
    `
      .cb-row {
        display: inline-flex;
        align-items: flex-start;
        gap: var(--space-2);
        cursor: pointer;
        user-select: none;
      }
      .cb-row.disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .box {
        width: 18px;
        height: 18px;
        margin-top: 2px;
        flex: none;
        display: grid;
        place-items: center;
        padding: 0;
        border: 1.5px solid var(--border-strong);
        border-radius: 6px;
        background: var(--surface);
        color: var(--control-glyph);
        cursor: inherit;
        transition: background-color var(--duration-fast) var(--ease-standard),
          border-color var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .box[data-state='checked'],
      .box[data-state='indeterminate'] {
        background: var(--control-on);
        border-color: var(--control-on);
      }
      .box:active:not(:disabled) {
        transform: scale(0.92);
      }
      .label-text {
        display: flex;
        flex-direction: column;
        font-size: var(--text-sm);
        color: var(--foreground);
      }
      .desc {
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcCheckboxComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly description = input<string>('');
  readonly indeterminate = input<boolean>(false);
  readonly disabled = input<boolean>(false);

  readonly checked = model<boolean>(false);
  private readonly cvaDisabled = signal<boolean>(false);

  private onChangeFn: (v: boolean) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  toggle(): void {
    if (this.isDisabled()) return;
    const next = !this.checked();
    this.checked.set(next);
    this.onChangeFn(next);
    this.onTouchedFn();
  }

  writeValue(v: boolean | null): void {
    this.checked.set(Boolean(v));
  }
  registerOnChange(fn: (v: boolean) => void): void {
    this.onChangeFn = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }
  setDisabledState(d: boolean): void {
    this.cvaDisabled.set(d);
  }
}
