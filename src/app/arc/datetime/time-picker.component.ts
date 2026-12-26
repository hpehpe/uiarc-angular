import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  computed,
  forwardRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-time-picker',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcTimePickerComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <label class="label">{{ label() }}</label>
      }
      <button
        type="button"
        class="trigger"
        [class.open]="open()"
        [class.placeholder]="!value()"
        [disabled]="isDisabled()"
        [attr.aria-expanded]="open()"
        aria-haspopup="listbox"
        (click)="toggle()"
      >
        <svg class="clock-icon" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" stroke-width="1.35" />
          <path d="M7.5 4.5V7.75L9.75 9" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="trigger-text">{{ displayLabel() }}</span>
      </button>

      @if (open()) {
        <div class="dropdown" role="listbox" [attr.aria-label]="label() || 'Select time'">
          @for (slot of slots(); track slot.value) {
            <button
              type="button"
              role="option"
              class="slot"
              [class.selected]="slot.value === value()"
              [attr.aria-selected]="slot.value === value()"
              (click)="select(slot.value)"
            >
              <span>{{ slot.label }}</span>
              @if (slot.value === value()) {
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                  <path d="M2.5 6.8L5.2 9.4L10.5 3.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        position: relative;
      }
      .field {
        position: relative;
        display: grid;
      }
      .label {
        margin-bottom: 6px;
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--foreground);
      }
      .trigger {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        min-height: var(--control-height-md);
        padding: 0 12px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        text-align: left;
        cursor: pointer;
        transition: border-color var(--duration-fast) var(--ease-standard);
      }
      .trigger:hover:not(:disabled) {
        border-color: var(--text-muted);
      }
      .trigger.open {
        border-color: var(--accent);
      }
      .trigger.placeholder {
        color: var(--text-muted);
      }
      .trigger:disabled {
        opacity: 0.55;
        cursor: not-allowed;
        background: var(--surface-muted);
      }
      .clock-icon {
        flex: none;
        color: var(--text-muted);
      }
      .trigger-text {
        font-variant-numeric: tabular-nums;
      }
      .dropdown {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        right: 0;
        z-index: 40;
        max-height: 220px;
        overflow-y: auto;
        padding: 4px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
      }
      .slot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        padding: 7px 10px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-variant-numeric: tabular-nums;
        cursor: pointer;
      }
      .slot:hover {
        background: var(--surface-muted);
      }
      .slot.selected {
        background: var(--accent-subtle);
        color: var(--accent-strong);
        font-weight: 500;
      }
    `,
  ],
})
export class ArcTimePickerComponent implements ControlValueAccessor {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  readonly label = input<string>('');
  readonly placeholder = input<string>('Select time...');
  readonly stepMinutes = input<number>(30);
  readonly use24Hour = input<boolean>(true);
  readonly disabled = input<boolean>(false);

  /** 24-hour HH:mm string, e.g. "09:00" or "17:30". */
  readonly value = model<string>('');
  readonly open = signal(false);
  private readonly cvaDisabled = signal(false);

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  readonly slots = computed(() => {
    const step = Math.max(5, Math.min(60, this.stepMinutes()));
    const list: Array<{ value: string; label: string }> = [];
    for (let total = 0; total < 24 * 60; total += step) {
      const h = Math.floor(total / 60);
      const m = total % 60;
      const val = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      list.push({ value: val, label: this.formatTime(h, m) });
    }
    return list;
  });

  readonly displayLabel = computed(() => {
    const v = this.value();
    if (!v) return this.placeholder();
    const parts = /^(\d{2}):(\d{2})$/.exec(v);
    if (!parts) return v;
    return this.formatTime(Number(parts[1]), Number(parts[2]));
  });

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  toggle(): void {
    if (this.isDisabled()) return;
    this.open.update((v) => !v);
  }

  select(val: string): void {
    this.value.set(val);
    this.onChangeFn(val);
    this.onTouchedFn();
    this.open.set(false);
  }

  private formatTime(h: number, m: number): string {
    const mm = String(m).padStart(2, '0');
    if (this.use24Hour()) {
      return `${String(h).padStart(2, '0')}:${mm}`;
    }
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${mm} ${suffix}`;
  }

  @HostListener('document:click', ['$event'])
  onDocClick(event: MouseEvent): void {
    if (!this.open() || !isPlatformBrowser(this.platformId)) return;
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.open.set(false);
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
