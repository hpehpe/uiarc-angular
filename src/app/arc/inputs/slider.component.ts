import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-slider',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcSliderComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label() || showValue()) {
        <div class="head">
          <span class="label">{{ label() }}</span>
          @if (showValue()) {
            <span class="val">{{ value() }}{{ suffix() }}</span>
          }
        </div>
      }
      <div class="track-wrap">
        <div class="track-bg">
          <div class="track-fill" [style.width.%]="percent()"></div>
        </div>
        <input
          type="range"
          class="native-range"
          [attr.min]="min()"
          [attr.max]="max()"
          [attr.step]="step()"
          [disabled]="isDisabled()"
          [value]="value()"
          (input)="onInput($event)"
        />
      </div>
    </div>
  `,
  styles: [
    `
      .field {
        display: grid;
        gap: 8px;
      }
      .head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
      }
      .label {
        font-size: var(--text-sm);
        font-weight: 500;
      }
      .val {
        font-size: var(--text-xs);
        font-weight: 600;
        color: var(--text-secondary);
        font-variant-numeric: tabular-nums;
      }
      .track-wrap {
        position: relative;
        height: 22px;
        display: flex;
        align-items: center;
      }
      .track-bg {
        position: absolute;
        left: 0;
        right: 0;
        height: 6px;
        border-radius: var(--radius-pill);
        background: var(--control-track);
        overflow: hidden;
        pointer-events: none;
      }
      .track-fill {
        height: 100%;
        background: var(--control-fill);
        border-radius: inherit;
      }
      .native-range {
        position: relative;
        z-index: 1;
        width: 100%;
        margin: 0;
        background: transparent;
        appearance: none;
        cursor: pointer;
      }
      .native-range::-webkit-slider-thumb {
        appearance: none;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: var(--control-thumb);
        border: 1.5px solid var(--control-fill);
        box-shadow: var(--control-thumb-shadow);
      }
    `,
  ],
})
export class ArcSliderComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly suffix = input<string>('');
  readonly showValue = input<boolean>(true);
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly disabled = input<boolean>(false);

  readonly value = model<number>(50);
  private readonly cvaDisabled = signal<boolean>(false);

  readonly percent = computed(() => {
    const span = Math.max(1, this.max() - this.min());
    return Math.max(0, Math.min(100, ((this.value() - this.min()) / span) * 100));
  });

  private onChangeFn: (v: number) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  onInput(event: Event): void {
    const v = Number((event.target as HTMLInputElement).value);
    this.value.set(v);
    this.onChangeFn(v);
    this.onTouchedFn();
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
