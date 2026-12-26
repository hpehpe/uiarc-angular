import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface ArcRadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

@Component({
  selector: 'arc-radio-group',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcRadioGroupComponent),
      multi: true,
    },
  ],
  template: `
    <div
      class="radio-group"
      [class.horizontal]="orientation() === 'horizontal'"
      role="radiogroup"
      [attr.aria-label]="ariaLabel()"
    >
      @for (opt of options(); track opt.value) {
        <button
          type="button"
          role="radio"
          class="radio-row"
          [class.selected]="value() === opt.value"
          [attr.aria-checked]="value() === opt.value"
          [disabled]="opt.disabled || isDisabled()"
          (click)="select(opt.value)"
        >
          <span class="circle" aria-hidden="true">
            @if (value() === opt.value) {
              <span class="dot"></span>
            }
          </span>
          <span class="copy">
            <span class="title">{{ opt.label }}</span>
            @if (opt.description) {
              <span class="desc">{{ opt.description }}</span>
            }
          </span>
        </button>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .radio-group {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .radio-group.horizontal {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 14px;
      }
      .radio-row {
        display: inline-flex;
        align-items: flex-start;
        gap: 10px;
        padding: 4px 2px;
        border: 0;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        text-align: left;
        cursor: pointer;
      }
      .radio-row:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .circle {
        display: grid;
        place-items: center;
        width: 18px;
        height: 18px;
        margin-top: 1px;
        border-radius: 50%;
        border: 1.5px solid var(--border-strong);
        background: var(--surface);
        flex: none;
        transition: border-color var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard);
      }
      .radio-row.selected .circle {
        border-color: var(--control-on);
        background: var(--control-on);
      }
      .dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--control-glyph);
      }
      .copy {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .title {
        font-size: var(--text-sm);
        font-weight: 500;
      }
      .desc {
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcRadioGroupComponent implements ControlValueAccessor {
  readonly options = input.required<ReadonlyArray<ArcRadioOption>>();
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly ariaLabel = input<string>('Radio options');
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  private readonly cvaDisabled = signal(false);

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  select(val: string): void {
    if (this.isDisabled()) return;
    this.value.set(val);
    this.onChangeFn(val);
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
