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
import { ArcCalendarComponent, type ArcDateMatcher, parseIsoDate } from './calendar.component';

@Component({
  selector: 'arc-date-picker',
  standalone: true,
  imports: [ArcCalendarComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcDatePickerComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <label class="label">{{ label() }}</label>
      }
      <div class="trigger-wrap">
        <button
          type="button"
          class="trigger"
          [class.open]="open()"
          [class.placeholder]="!value()"
          [disabled]="isDisabled()"
          [attr.aria-expanded]="open()"
          aria-haspopup="dialog"
          (click)="toggle()"
        >
          <svg class="cal-icon" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
            <rect x="2" y="3" width="11" height="10" rx="2" stroke="currentColor" stroke-width="1.35" />
            <path d="M5 1.75V4M10 1.75V4M2 6.25H13" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" />
          </svg>
          <span class="trigger-text">{{ formattedValue() }}</span>
        </button>

        @if (clearable() && value() && !isDisabled()) {
          <button type="button" class="clear-btn" aria-label="Clear date" (click)="clear($event)">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M3 3L9 9M9 3L3 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
            </svg>
          </button>
        }
      </div>

      @if (open()) {
        <div class="popover" role="dialog" aria-label="Choose date">
          <arc-calendar
            [value]="value()"
            [minDate]="minDate()"
            [maxDate]="maxDate()"
            [disabledDates]="disabledDates()"
            [locale]="locale()"
            (dateSelected)="onPick($event)"
          />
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
      .trigger-wrap {
        position: relative;
        display: flex;
        align-items: center;
      }
      .trigger {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        min-height: var(--control-height-md);
        padding: 0 34px 0 12px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        text-align: left;
        cursor: pointer;
        transition: border-color var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard);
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
      .cal-icon {
        flex: none;
        color: var(--text-muted);
      }
      .trigger-text {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .clear-btn {
        position: absolute;
        right: 8px;
        display: grid;
        place-items: center;
        width: 22px;
        height: 22px;
        padding: 0;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
      }
      .clear-btn:hover {
        background: var(--surface-muted);
        color: var(--foreground);
      }
      .popover {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: 40;
        filter: drop-shadow(0 12px 24px rgb(0 0 0 / 0.14));
      }
    `,
  ],
})
export class ArcDatePickerComponent implements ControlValueAccessor {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  readonly label = input<string>('');
  readonly placeholder = input<string>('Select date...');
  readonly minDate = input<string | null>(null);
  readonly maxDate = input<string | null>(null);
  readonly disabledDates = input<ArcDateMatcher | null>(null);
  readonly locale = input<string>('en-US');
  readonly clearable = input<boolean>(true);
  readonly disabled = input<boolean>(false);

  readonly value = model<string | null>(null);
  readonly open = signal(false);
  private readonly cvaDisabled = signal(false);

  private onChangeFn: (v: string | null) => void = () => {};
  private onTouchedFn: () => void = () => {};

  readonly formattedValue = computed(() => {
    const d = parseIsoDate(this.value());
    if (!d) return this.placeholder();
    return new Intl.DateTimeFormat(this.locale(), {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(d);
  });

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  toggle(): void {
    if (this.isDisabled()) return;
    this.open.update((v) => !v);
  }

  onPick(iso: string): void {
    this.value.set(iso);
    this.onChangeFn(iso);
    this.onTouchedFn();
    this.open.set(false);
  }

  clear(event: MouseEvent): void {
    event.stopPropagation();
    this.value.set(null);
    this.onChangeFn(null);
    this.onTouchedFn();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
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
    this.value.set(v ?? null);
  }
  registerOnChange(fn: (v: string | null) => void): void {
    this.onChangeFn = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }
  setDisabledState(d: boolean): void {
    this.cvaDisabled.set(d);
  }
}
