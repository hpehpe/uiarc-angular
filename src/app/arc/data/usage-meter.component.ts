import { Component, computed, input, signal } from '@angular/core';

export interface ArcUsageSegment {
  id: string;
  label: string;
  value: number;
  color?: string;
}

const SERIES = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];

@Component({
  selector: 'arc-usage-meter',
  standalone: true,
  template: `
    <div class="meter-card" (mouseleave)="hoveredId.set(null)">
      <div class="top">
        <div class="title-block">
          <span class="label">{{ label() }}</span>
          <span class="summary">
            <strong>{{ formatNum(usedTotal()) }}</strong>
            / {{ formatNum(limit()) }}{{ unit() ? ' ' + unit() : '' }}
          </span>
        </div>

        <span class="status-pill" [attr.data-status]="status()">
          @if (status() === 'over') {
            {{ overLabel() }} ({{ formatNum(usedTotal() - limit()) }}{{ unit() ? ' ' + unit() : '' }})
          } @else if (status() === 'near') {
            {{ percentUsed() }}% used
          } @else {
            {{ formatNum(Math.max(0, limit() - usedTotal())) }}{{ unit() ? ' ' + unit() : '' }} {{ freeLabel() }}
          }
        </span>
      </div>

      <div class="track" role="img" [attr.aria-label]="label() + ': ' + percentUsed() + '% used'">
        @for (seg of computedSegments(); track seg.id) {
          <span
            class="seg"
            [style.width.%]="seg.pct"
            [style.background]="seg.color"
            [class.dimmed]="hoveredId() !== null && hoveredId() !== seg.id"
            (mouseenter)="hoveredId.set(seg.id)"
          ></span>
        }
      </div>

      <div class="legend">
        @for (seg of computedSegments(); track seg.id) {
          <button
            type="button"
            class="leg-item"
            [class.active]="hoveredId() === seg.id"
            (mouseenter)="hoveredId.set(seg.id)"
            (focus)="hoveredId.set(seg.id)"
            (blur)="hoveredId.set(null)"
          >
            <span class="swatch" [style.background]="seg.color" aria-hidden="true"></span>
            <span>{{ seg.label }}</span>
            <span class="leg-val">{{ formatNum(seg.value) }}{{ unit() ? ' ' + unit() : '' }}</span>
          </button>
        }
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .meter-card {
        padding: var(--space-5);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        font-family: var(--font-body);
      }
      .top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .title-block {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .label {
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--foreground);
      }
      .summary {
        font-size: var(--text-xs);
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
      }
      .summary strong {
        color: var(--foreground);
      }
      .status-pill {
        --st-ink: var(--text-secondary);
        padding: 2px 9px;
        border-radius: var(--radius-pill);
        border: 1px solid color-mix(in oklab, var(--st-ink) 20%, var(--surface));
        background: color-mix(in oklab, var(--st-ink) 8%, var(--surface));
        color: var(--st-ink);
        font-size: var(--text-xs);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .status-pill[data-status='near'] { --st-ink: var(--warning); }
      .status-pill[data-status='over'] { --st-ink: var(--danger); }
      .track {
        display: flex;
        gap: 2px;
        height: 10px;
        border-radius: var(--radius-pill);
        background: var(--surface-muted);
        overflow: hidden;
      }
      .seg {
        height: 100%;
        border-radius: 3px;
        transition: width var(--duration-spring) var(--ease-spring),
          opacity var(--duration-fast) var(--ease-standard);
      }
      .seg.dimmed {
        opacity: 0.38;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        margin-top: 12px;
      }
      .leg-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 6px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--text-secondary);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        cursor: pointer;
      }
      .leg-item:hover,
      .leg-item.active {
        background: var(--surface-muted);
        color: var(--foreground);
      }
      .swatch {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }
      .leg-val {
        font-weight: 500;
        color: var(--foreground);
        font-variant-numeric: tabular-nums;
      }
    `,
  ],
})
export class ArcUsageMeterComponent {
  protected readonly Math = Math;

  readonly label = input.required<string>();
  readonly segments = input.required<ReadonlyArray<ArcUsageSegment>>();
  readonly limit = input.required<number>();
  readonly unit = input<string>('');
  readonly decimals = input<number>(0);
  readonly freeLabel = input<string>('remaining');
  readonly overLabel = input<string>('Over limit');
  readonly warnAt = input<number>(0.85);

  readonly hoveredId = signal<string | null>(null);

  readonly usedTotal = computed(() =>
    this.segments().reduce((sum, s) => sum + Math.max(0, s.value), 0),
  );

  readonly percentUsed = computed(() => {
    const lim = Math.max(0.0001, this.limit());
    return Math.round((this.usedTotal() / lim) * 100);
  });

  readonly status = computed<'ok' | 'near' | 'over'>(() => {
    const ratio = this.usedTotal() / Math.max(0.0001, this.limit());
    if (ratio > 1) return 'over';
    if (ratio >= this.warnAt()) return 'near';
    return 'ok';
  });

  readonly computedSegments = computed(() => {
    const denom = Math.max(this.limit(), this.usedTotal(), 0.0001);
    return this.segments().map((s, idx) => ({
      ...s,
      pct: Math.max(0, (Math.max(0, s.value) / denom) * 100),
      color: s.color ?? SERIES[idx % SERIES.length],
    }));
  });

  formatNum(n: number): string {
    return n.toLocaleString('en-US', {
      minimumFractionDigits: this.decimals(),
      maximumFractionDigits: this.decimals(),
    });
  }
}
