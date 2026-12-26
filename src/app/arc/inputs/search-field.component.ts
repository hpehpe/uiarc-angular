import { Component, forwardRef, input, model, output, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-search-field',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcSearchFieldComponent),
      multi: true,
    },
  ],
  template: `
    <div class="search-wrap">
      <svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="search"
        class="input"
        [attr.placeholder]="placeholder()"
        [disabled]="isDisabled()"
        [value]="value()"
        (input)="onInput($event)"
        (keydown.enter)="submitted.emit(value())"
      />
      @if (value()) {
        <button type="button" class="clear-btn" aria-label="Clear search" (click)="clear()">✕</button>
      } @else if (shortcutHint()) {
        <kbd class="kbd">{{ shortcutHint() }}</kbd>
      }
    </div>
  `,
  styles: [
    `
      .search-wrap {
        position: relative;
        display: flex;
        align-items: center;
      }
      .icon {
        position: absolute;
        left: 11px;
        color: var(--text-muted);
        pointer-events: none;
      }
      .input {
        width: 100%;
        min-height: var(--control-height-md);
        padding: 0 36px 0 34px;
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
      .clear-btn {
        position: absolute;
        right: 8px;
        border: 0;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
        padding: 4px;
      }
      .kbd {
        position: absolute;
        right: 8px;
        padding: 1px 6px;
        border: 1px solid var(--border);
        border-radius: 6px;
        background: var(--surface-muted);
        color: var(--text-muted);
        font-family: inherit;
        font-size: 11px;
      }
    `,
  ],
})
export class ArcSearchFieldComponent implements ControlValueAccessor {
  readonly placeholder = input<string>('Search…');
  readonly shortcutHint = input<string>('');
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  readonly submitted = output<string>();
  private readonly cvaDisabled = signal<boolean>(false);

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
  clear(): void {
    this.value.set('');
    this.onChangeFn('');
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
