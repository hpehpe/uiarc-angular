import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

const DEFAULT_SWATCHES = [
  '#2563eb',
  '#7747ff',
  '#0db879',
  '#f3ad20',
  '#f48120',
  '#f15f55',
  '#ed4e9d',
  '#334155',
];

@Component({
  selector: 'arc-color-picker',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcColorPickerComponent),
      multi: true,
    },
  ],
  template: `
    <div class="cp">
      @if (label()) {
        <label class="lbl">{{ label() }}</label>
      }
      <div class="row">
        <div class="swatches" role="radiogroup" aria-label="Color presets">
          @for (hex of swatches(); track hex) {
            <button
              type="button"
              role="radio"
              class="swatch"
              [style.background]="hex"
              [class.selected]="value().toLowerCase() === hex.toLowerCase()"
              [attr.aria-checked]="value().toLowerCase() === hex.toLowerCase()"
              [attr.aria-label]="'Select color ' + hex"
              [disabled]="isDisabled()"
              (click)="pick(hex)"
            ></button>
          }
        </div>
        <input
          type="text"
          class="hex-input"
          [value]="value()"
          [disabled]="isDisabled()"
          aria-label="Hex color value"
          (input)="onHex($event)"
        />
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .cp { font-family: var(--font-body); }
      .lbl { display: block; margin-bottom: 6px; font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
      .swatches { display: flex; flex-wrap: wrap; gap: 6px; }
      .swatch {
        width: 22px;
        height: 22px;
        padding: 0;
        border: 2px solid var(--surface);
        border-radius: 50%;
        box-shadow: 0 0 0 1px var(--border-strong);
        cursor: pointer;
        transition: transform var(--duration-instant) var(--ease-spring);
      }
      .swatch:hover { transform: scale(1.12); }
      .swatch.selected { box-shadow: 0 0 0 2px var(--foreground); }
      .hex-input {
        width: 92px;
        height: var(--control-height-sm);
        padding: 0 9px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font-family: ui-monospace, monospace;
        font-size: var(--text-xs);
      }
    `,
  ],
})
export class ArcColorPickerComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly swatches = input<ReadonlyArray<string>>(DEFAULT_SWATCHES);
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('#2563eb');
  private readonly cvaDisabled = signal(false);

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  pick(hex: string): void {
    this.value.set(hex);
    this.onChangeFn(hex);
    this.onTouchedFn();
  }

  onHex(event: Event): void {
    const v = (event.target as HTMLInputElement).value.trim();
    this.value.set(v);
    this.onChangeFn(v);
  }

  writeValue(v: string | null): void {
    this.value.set(v ?? '#2563eb');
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
