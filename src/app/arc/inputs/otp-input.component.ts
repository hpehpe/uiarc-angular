import {
  Component,
  ElementRef,
  computed,
  forwardRef,
  input,
  model,
  output,
  signal,
  viewChildren,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-otp-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcOtpInputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <label class="label">{{ label() }}</label>
      }
      <div class="cells" role="group" [attr.aria-label]="label() || 'Verification code'">
        @for (slot of slots(); track slot.index) {
          <input
            #cellEl
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            maxlength="1"
            class="cell"
            [class.filled]="slot.char !== ''"
            [disabled]="isDisabled()"
            [value]="slot.char"
            [attr.aria-label]="'Digit ' + (slot.index + 1)"
            (input)="onCellInput($event, slot.index)"
            (keydown)="onCellKeydown($event, slot.index)"
            (paste)="onPaste($event)"
          />
        }
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: inline-block;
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
      .cells {
        display: flex;
        gap: 8px;
      }
      .cell {
        width: 40px;
        height: 44px;
        padding: 0;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        text-align: center;
        font-family: var(--font-display);
        font-size: var(--text-lg);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        transition: border-color var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .cell:focus {
        border-color: var(--accent);
        transform: translateY(-1px);
      }
      .cell.filled {
        border-color: color-mix(in oklab, var(--accent) 55%, var(--border-strong));
      }
      .cell:disabled {
        opacity: 0.5;
        background: var(--surface-muted);
        cursor: not-allowed;
      }
    `,
  ],
})
export class ArcOtpInputComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly length = input<number>(6);
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  readonly completed = output<string>();

  private readonly cellInputs = viewChildren<ElementRef<HTMLInputElement>>('cellEl');
  private readonly cvaDisabled = signal(false);

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  readonly slots = computed(() => {
    const len = Math.max(4, Math.min(8, this.length()));
    const chars = this.value().replace(/\D/g, '').slice(0, len);
    return Array.from({ length: len }, (_, index) => ({
      index,
      char: chars[index] ?? '',
    }));
  });

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  onCellInput(event: Event, index: number): void {
    const inputEl = event.target as HTMLInputElement;
    const digit = inputEl.value.replace(/\D/g, '').slice(-1);
    const len = this.slots().length;
    const arr = this.slots().map((s) => s.char);
    arr[index] = digit;
    const next = arr.join('').slice(0, len);
    this.updateCode(next);
    if (digit && index + 1 < len) {
      this.focusCell(index + 1);
    }
  }

  onCellKeydown(event: KeyboardEvent, index: number): void {
    if (event.key === 'Backspace' && !this.slots()[index]?.char && index > 0) {
      event.preventDefault();
      this.focusCell(index - 1);
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      this.focusCell(index - 1);
    } else if (event.key === 'ArrowRight' && index + 1 < this.slots().length) {
      event.preventDefault();
      this.focusCell(index + 1);
    }
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const raw = event.clipboardData?.getData('text') ?? '';
    const digits = raw.replace(/\D/g, '').slice(0, this.slots().length);
    if (!digits) return;
    this.updateCode(digits);
    this.focusCell(Math.min(digits.length, this.slots().length - 1));
  }

  private updateCode(code: string): void {
    this.value.set(code);
    this.onChangeFn(code);
    this.onTouchedFn();
    if (code.length === this.slots().length) {
      this.completed.emit(code);
    }
  }

  private focusCell(index: number): void {
    this.cellInputs()[index]?.nativeElement.focus();
  }

  writeValue(v: string | null): void {
    this.value.set((v ?? '').replace(/\D/g, ''));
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
