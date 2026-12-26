import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-switch',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcSwitchComponent),
      multi: true,
    },
  ],
  template: `
    <button
      type="button"
      role="switch"
      class="switch"
      [attr.aria-checked]="checked()"
      [attr.data-state]="checked() ? 'checked' : 'unchecked'"
      [disabled]="isDisabled()"
      (click)="toggle()"
    >
      <span class="track">
        <span class="thumb"></span>
      </span>
      @if (label()) {
        <span class="label">{{ label() }}</span>
      }
    </button>
  `,
  styles: [
    `
      .switch {
        display: inline-flex;
        min-height: var(--control-height-md);
        align-items: center;
        gap: var(--space-3);
        padding: 0;
        border: 0;
        color: var(--foreground);
        background: transparent;
        font: inherit;
        font-size: var(--text-sm);
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      .switch:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
      .track {
        position: relative;
        box-sizing: border-box;
        display: flex;
        flex: 0 0 auto;
        width: 42px;
        height: 24px;
        align-items: center;
        padding: 3px;
        border-radius: var(--radius-pill);
        background: var(--control-track);
        isolation: isolate;
        transition: background-color var(--duration-fast) var(--ease-standard);
      }
      .track::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        background: var(--control-on);
        opacity: 0;
        transition: opacity var(--duration-standard) var(--ease-standard);
      }
      .switch[data-state='checked'] .track::before {
        opacity: 1;
      }
      .thumb {
        flex: 0 0 auto;
        width: 18px;
        height: 18px;
        border-radius: var(--radius-pill);
        background: var(--control-thumb);
        box-shadow: var(--control-thumb-shadow);
        transform: translateX(0);
        transition: transform var(--duration-spring) var(--ease-spring),
          background-color var(--duration-standard) var(--ease-standard);
      }
      .switch[data-state='checked'] .thumb {
        background: var(--control-thumb-on);
        transform: translateX(18px);
      }
      .label {
        line-height: var(--leading-body);
      }
    `,
  ],
})
export class ArcSwitchComponent implements ControlValueAccessor {
  readonly label = input<string>('');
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
