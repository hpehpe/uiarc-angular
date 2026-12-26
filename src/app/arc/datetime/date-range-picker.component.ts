import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  computed,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { ArcCalendarComponent, parseIsoDate, toIsoDate } from './calendar.component';

export interface ArcDateRange {
  start: string | null;
  end: string | null;
}

export interface ArcDateRangePreset {
  label: string;
  range: () => ArcDateRange;
}

const DEFAULT_PRESETS: ReadonlyArray<ArcDateRangePreset> = [
  {
    label: 'Last 7 days',
    range: () => {
      const end = new Date();
      const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 6);
      return { start: toIsoDate(start), end: toIsoDate(end) };
    },
  },
  {
    label: 'Last 30 days',
    range: () => {
      const end = new Date();
      const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 29);
      return { start: toIsoDate(start), end: toIsoDate(end) };
    },
  },
  {
    label: 'This month',
    range: () => {
      const now = new Date();
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      return { start: toIsoDate(start), end: toIsoDate(end) };
    },
  },
  {
    label: 'This quarter',
    range: () => {
      const now = new Date();
      const qMonth = Math.floor(now.getMonth() / 3) * 3;
      const start = new Date(now.getFullYear(), qMonth, 1);
      const end = new Date(now.getFullYear(), qMonth + 3, 0);
      return { start: toIsoDate(start), end: toIsoDate(end) };
    },
  },
];

@Component({
  selector: 'arc-date-range-picker',
  standalone: true,
  imports: [ArcCalendarComponent],
  template: `
    <div class="field">
      @if (label()) {
        <label class="label">{{ label() }}</label>
      }
      <button
        type="button"
        class="trigger"
        [class.open]="open()"
        [class.placeholder]="!range().start"
        [disabled]="disabled()"
        [attr.aria-expanded]="open()"
        aria-haspopup="dialog"
        (click)="toggle()"
      >
        <svg class="cal-icon" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <rect x="2" y="3" width="11" height="10" rx="2" stroke="currentColor" stroke-width="1.35" />
          <path d="M5 1.75V4M10 1.75V4M2 6.25H13" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" />
        </svg>
        <span class="trigger-text">{{ summaryText() }}</span>
      </button>

      @if (open()) {
        <div class="popover" role="dialog" aria-label="Choose date range" (mouseleave)="hoveredIso.set(null)">
          @if (showPresets()) {
            <div class="presets">
              @for (preset of presets(); track preset.label) {
                <button type="button" class="preset-btn" (click)="applyPreset(preset)">
                  {{ preset.label }}
                </button>
              }
            </div>
          }
          <arc-calendar
            [rangeStart]="effectiveStart()"
            [rangeEnd]="effectiveEnd()"
            [showToday]="false"
            [locale]="locale()"
            (dateSelected)="onDayClick($event)"
            (hoveredDate)="onHover($event)"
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
      .cal-icon {
        flex: none;
        color: var(--text-muted);
      }
      .trigger-text {
        font-variant-numeric: tabular-nums;
      }
      .popover {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: 40;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 8px;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
      }
      .presets {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 124px;
        padding-right: 8px;
        border-right: 1px solid var(--border-subtle);
      }
      .preset-btn {
        padding: 7px 10px;
        border: 0;
        border-radius: 9px;
        background: transparent;
        color: var(--text-secondary);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        text-align: left;
        cursor: pointer;
      }
      .preset-btn:hover {
        background: var(--surface-muted);
        color: var(--foreground);
      }
    `,
  ],
})
export class ArcDateRangePickerComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  readonly label = input<string>('');
  readonly placeholder = input<string>('Select date range...');
  readonly locale = input<string>('en-US');
  readonly showPresets = input<boolean>(true);
  readonly presets = input<ReadonlyArray<ArcDateRangePreset>>(DEFAULT_PRESETS);
  readonly disabled = input<boolean>(false);

  readonly range = model<ArcDateRange>({ start: null, end: null });

  readonly open = signal(false);
  readonly anchorStart = signal<string | null>(null);
  readonly hoveredIso = signal<string | null>(null);

  readonly effectiveStart = computed(() => this.anchorStart() ?? this.range().start);
  readonly effectiveEnd = computed(() => {
    if (this.anchorStart()) return this.hoveredIso();
    return this.range().end;
  });

  readonly summaryText = computed(() => {
    const r = this.range();
    const s = parseIsoDate(r.start);
    const e = parseIsoDate(r.end);
    if (!s) return this.placeholder();
    const fmt = new Intl.DateTimeFormat(this.locale(), { month: 'short', day: 'numeric', year: 'numeric' });
    if (!e) return `${fmt.format(s)} — …`;
    return `${fmt.format(s)} — ${fmt.format(e)}`;
  });

  toggle(): void {
    if (this.disabled()) return;
    this.open.update((v) => !v);
    if (!this.open()) {
      this.anchorStart.set(null);
      this.hoveredIso.set(null);
    }
  }

  onHover(iso: string): void {
    if (this.anchorStart()) {
      this.hoveredIso.set(iso);
    }
  }

  onDayClick(iso: string): void {
    const anchor = this.anchorStart();
    if (!anchor) {
      this.anchorStart.set(iso);
      this.hoveredIso.set(iso);
      return;
    }
    const start = anchor <= iso ? anchor : iso;
    const end = anchor <= iso ? iso : anchor;
    this.range.set({ start, end });
    this.anchorStart.set(null);
    this.hoveredIso.set(null);
    this.open.set(false);
  }

  applyPreset(preset: ArcDateRangePreset): void {
    this.range.set(preset.range());
    this.anchorStart.set(null);
    this.hoveredIso.set(null);
    this.open.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(event: MouseEvent): void {
    if (!this.open() || !isPlatformBrowser(this.platformId)) return;
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
      this.anchorStart.set(null);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) {
      this.open.set(false);
      this.anchorStart.set(null);
    }
  }
}
