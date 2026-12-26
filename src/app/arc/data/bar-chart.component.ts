import { Component, computed, input, signal } from '@angular/core';

export interface ArcBarChartDatum {
  label: string;
  value: number;
  hint?: string;
}

@Component({
  selector: 'arc-bar-chart',
  standalone: true,
  template: `
    <figure class="chart-card" (mouseleave)="activeIndex.set(null)">
      <figcaption class="chart-header">
        <div>
          @if (title()) {
            <div class="chart-title">{{ title() }}</div>
          }
          <div class="chart-readout">
            @if (activeDatum(); as active) {
              <span class="readout-value">{{ formatValue(active.value) }}</span>
              <span class="readout-label">{{ active.label }}{{ active.hint ? ' · ' + active.hint : '' }}</span>
            } @else {
              <span class="readout-value">{{ formatValue(totalValue()) }}</span>
              <span class="readout-label">{{ subtitle() }}</span>
            }
          </div>
        </div>
      </figcaption>

      <div class="bars-grid" [style.height.px]="height()" role="list" [attr.aria-label]="title() ?? 'Bar chart'">
        @for (item of bars(); track item.label; let idx = $index) {
          <button
            type="button"
            class="bar-col"
            role="listitem"
            [class.active]="activeIndex() === idx"
            [class.dimmed]="activeIndex() !== null && activeIndex() !== idx"
            [attr.aria-label]="item.label + ': ' + formatValue(item.value)"
            (mouseenter)="activeIndex.set(idx)"
            (focus)="activeIndex.set(idx)"
            (blur)="activeIndex.set(null)"
          >
            <span class="bar-track">
              <span class="bar-fill" [style.height.%]="item.pct"></span>
            </span>
            <span class="bar-label">{{ item.label }}</span>
          </button>
        }
      </div>
    </figure>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .chart-card {
        margin: 0;
        padding: var(--space-5);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
      }
      .chart-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        margin-bottom: var(--space-4);
      }
      .chart-title {
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--text-secondary);
      }
      .chart-readout {
        display: flex;
        align-items: baseline;
        gap: var(--space-2);
        margin-top: 4px;
      }
      .readout-value {
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 500;
        letter-spacing: -0.02em;
        font-variant-numeric: tabular-nums;
        color: var(--foreground);
      }
      .readout-label {
        font-family: var(--font-body);
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
      .bars-grid {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        align-items: end;
        gap: 10px;
      }
      .bar-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        height: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        cursor: pointer;
        transition: opacity var(--duration-fast) var(--ease-standard);
      }
      .bar-col.dimmed {
        opacity: 0.45;
      }
      .bar-track {
        display: flex;
        align-items: flex-end;
        width: 100%;
        flex: 1;
        border-radius: 8px;
        background: var(--surface-muted);
        overflow: hidden;
      }
      .bar-fill {
        width: 100%;
        min-height: 4px;
        border-radius: 8px 8px 3px 3px;
        background: var(--series-1);
        transition: height var(--duration-spring) var(--ease-spring),
          filter var(--duration-fast) var(--ease-standard);
      }
      .bar-col.active .bar-fill {
        filter: brightness(1.08);
      }
      .bar-label {
        font-family: var(--font-body);
        font-size: var(--text-xs);
        color: var(--text-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .bar-col.active .bar-label {
        color: var(--foreground);
        font-weight: 500;
      }
      @media (prefers-reduced-motion: reduce) {
        .bar-fill,
        .bar-col {
          transition: none;
        }
      }
    `,
  ],
})
export class ArcBarChartComponent {
  readonly title = input<string | null>(null);
  readonly subtitle = input<string>('Total');
  readonly data = input.required<ReadonlyArray<ArcBarChartDatum>>();
  readonly height = input<number>(176);
  readonly unitPrefix = input<string>('');
  readonly unitSuffix = input<string>('');

  readonly activeIndex = signal<number | null>(null);

  readonly totalValue = computed(() => this.data().reduce((acc, d) => acc + d.value, 0));

  readonly activeDatum = computed(() => {
    const idx = this.activeIndex();
    if (idx === null) return null;
    return this.data()[idx] ?? null;
  });

  readonly bars = computed(() => {
    const items = this.data();
    const max = Math.max(...items.map((d) => d.value), 1);
    return items.map((d) => ({
      ...d,
      pct: Math.max(2, Math.round((d.value / max) * 100)),
    }));
  });

  formatValue(val: number): string {
    return `${this.unitPrefix()}${val.toLocaleString()}${this.unitSuffix()}`;
  }
}
