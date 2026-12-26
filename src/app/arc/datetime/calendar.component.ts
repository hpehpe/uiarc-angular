import { Component, computed, input, model, output, signal } from '@angular/core';

export type ArcDateMatcher = (date: Date) => boolean;

export interface ArcCalendarCell {
  date: Date;
  iso: string;
  day: number;
  inMonth: boolean;
  isToday: boolean;
  disabled: boolean;
}

export function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseIsoDate(iso: string | null | undefined): Date | null {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

@Component({
  selector: 'arc-calendar',
  standalone: true,
  template: `
    <div class="arc-cal" role="application" [attr.aria-label]="monthLabel()">
      <div class="cal-head">
        <button type="button" class="nav-btn" aria-label="Previous month" (click)="shiftMonth(-1)">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M8.5 3.25L4.75 7L8.5 10.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <div class="month-title">{{ monthLabel() }}</div>

        <button type="button" class="nav-btn" aria-label="Next month" (click)="shiftMonth(1)">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M5.5 3.25L9.25 7L5.5 10.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>

      <div class="weekday-row" aria-hidden="true">
        @for (wd of weekdays; track wd) {
          <span class="weekday">{{ wd }}</span>
        }
      </div>

      <div class="days-grid" role="grid">
        @for (cell of cells(); track cell.iso) {
          <button
            type="button"
            class="day-cell"
            [class.outside]="!cell.inMonth"
            [class.today]="cell.isToday"
            [class.selected]="isSelected(cell.iso)"
            [class.in-range]="isInRange(cell.iso)"
            [class.range-start]="isRangeStart(cell.iso)"
            [class.range-end]="isRangeEnd(cell.iso)"
            [disabled]="cell.disabled"
            [attr.aria-label]="cell.iso"
            [attr.aria-pressed]="isSelected(cell.iso)"
            (click)="selectCell(cell)"
            (mouseenter)="hoveredDate.emit(cell.iso)"
          >
            <span>{{ cell.day }}</span>
          </button>
        }
      </div>

      @if (showToday()) {
        <div class="cal-foot">
          <button type="button" class="today-btn" (click)="goToToday()">Today</button>
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }
      .arc-cal {
        width: 276px;
        padding: var(--space-3);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        font-family: var(--font-body);
        user-select: none;
      }
      .cal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: var(--space-2);
      }
      .month-title {
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--foreground);
      }
      .nav-btn {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        padding: 0;
        border: 1px solid transparent;
        border-radius: 9px;
        background: transparent;
        color: var(--text-secondary);
        cursor: pointer;
        transition: background-color var(--duration-fast) var(--ease-standard),
          color var(--duration-fast) var(--ease-standard);
      }
      .nav-btn:hover {
        background: var(--surface-muted);
        color: var(--foreground);
      }
      .weekday-row,
      .days-grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 3px;
      }
      .weekday-row {
        margin-bottom: 4px;
      }
      .weekday {
        display: grid;
        place-items: center;
        height: 24px;
        font-size: 11px;
        font-weight: 500;
        color: var(--text-muted);
      }
      .day-cell {
        position: relative;
        display: grid;
        place-items: center;
        height: 32px;
        padding: 0;
        border: 1px solid transparent;
        border-radius: 9px;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        transition: background-color var(--duration-fast) var(--ease-standard),
          color var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .day-cell:hover:not(:disabled):not(.selected) {
        background: var(--surface-muted);
      }
      .day-cell:active:not(:disabled) {
        transform: scale(0.94);
      }
      .day-cell.outside {
        color: var(--text-muted);
        opacity: 0.52;
      }
      .day-cell.today:not(.selected) {
        border-color: color-mix(in oklab, var(--accent) 45%, var(--border));
        font-weight: 600;
      }
      .day-cell.in-range {
        background: var(--accent-subtle);
        color: var(--foreground);
        border-radius: 5px;
      }
      .day-cell.selected,
      .day-cell.range-start,
      .day-cell.range-end {
        background: var(--accent);
        color: var(--accent-foreground);
        font-weight: 600;
        opacity: 1;
      }
      .day-cell.range-start {
        border-radius: 9px 5px 5px 9px;
      }
      .day-cell.range-end {
        border-radius: 5px 9px 9px 5px;
      }
      .day-cell.range-start.range-end {
        border-radius: 9px;
      }
      .day-cell:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
      .cal-foot {
        display: flex;
        justify-content: flex-end;
        margin-top: var(--space-2);
        padding-top: var(--space-2);
        border-top: 1px solid var(--border-subtle);
      }
      .today-btn {
        padding: 4px 10px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--accent);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
      .today-btn:hover {
        background: var(--accent-subtle);
      }
    `,
  ],
})
export class ArcCalendarComponent {
  readonly value = model<string | null>(null);
  readonly rangeStart = input<string | null>(null);
  readonly rangeEnd = input<string | null>(null);
  readonly minDate = input<string | null>(null);
  readonly maxDate = input<string | null>(null);
  readonly disabledDates = input<ArcDateMatcher | null>(null);
  readonly showToday = input<boolean>(true);
  readonly locale = input<string>('en-US');

  readonly dateSelected = output<string>();
  readonly hoveredDate = output<string>();

  readonly weekdays = WEEKDAYS;
  private readonly todayIso = toIsoDate(new Date());
  readonly viewMonth = signal<Date>(this.initialMonth());

  readonly monthLabel = computed(() =>
    new Intl.DateTimeFormat(this.locale(), { month: 'long', year: 'numeric' }).format(this.viewMonth()),
  );

  readonly cells = computed<ArcCalendarCell[]>(() => {
    const vm = this.viewMonth();
    const year = vm.getFullYear();
    const month = vm.getMonth();
    const first = new Date(year, month, 1);
    const startOffset = first.getDay();
    const gridStart = new Date(year, month, 1 - startOffset);
    const minIso = this.minDate();
    const maxIso = this.maxDate();
    const matcher = this.disabledDates();

    return Array.from({ length: 42 }, (_, idx) => {
      const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + idx);
      const iso = toIsoDate(date);
      const disabled =
        (minIso !== null && iso < minIso) ||
        (maxIso !== null && iso > maxIso) ||
        (matcher ? matcher(date) : false);
      return {
        date,
        iso,
        day: date.getDate(),
        inMonth: date.getMonth() === month,
        isToday: iso === this.todayIso,
        disabled,
      };
    });
  });

  shiftMonth(delta: number): void {
    this.viewMonth.update((m) => new Date(m.getFullYear(), m.getMonth() + delta, 1));
  }

  goToToday(): void {
    const now = new Date();
    this.viewMonth.set(new Date(now.getFullYear(), now.getMonth(), 1));
    const minIso = this.minDate();
    const maxIso = this.maxDate();
    const matcher = this.disabledDates();
    const disabled =
      (minIso !== null && this.todayIso < minIso) ||
      (maxIso !== null && this.todayIso > maxIso) ||
      (matcher ? matcher(now) : false);
    if (!disabled) {
      this.value.set(this.todayIso);
      this.dateSelected.emit(this.todayIso);
    }
  }

  selectCell(cell: ArcCalendarCell): void {
    if (cell.disabled) return;
    if (!cell.inMonth) {
      this.viewMonth.set(new Date(cell.date.getFullYear(), cell.date.getMonth(), 1));
    }
    this.value.set(cell.iso);
    this.dateSelected.emit(cell.iso);
  }

  isSelected(iso: string): boolean {
    if (this.rangeStart() || this.rangeEnd()) {
      return iso === this.rangeStart() || iso === this.rangeEnd();
    }
    return this.value() === iso;
  }

  isRangeStart(iso: string): boolean {
    const s = this.rangeStart();
    const e = this.rangeEnd();
    if (!s) return false;
    const lo = e && e < s ? e : s;
    return iso === lo;
  }

  isRangeEnd(iso: string): boolean {
    const s = this.rangeStart();
    const e = this.rangeEnd();
    if (!s || !e) return false;
    const hi = e < s ? s : e;
    return iso === hi;
  }

  isInRange(iso: string): boolean {
    const s = this.rangeStart();
    const e = this.rangeEnd();
    if (!s || !e) return false;
    const lo = s <= e ? s : e;
    const hi = s <= e ? e : s;
    return iso > lo && iso < hi;
  }

  private initialMonth(): Date {
    const d = parseIsoDate(this.value()) ?? new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  }
}
