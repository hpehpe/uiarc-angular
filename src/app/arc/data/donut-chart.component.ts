import { Component, computed, input, signal } from '@angular/core';

export interface ArcDonutDatum {
  label: string;
  value: number;
  color?: string;
}

const SERIES_COLORS = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];

@Component({
  selector: 'arc-donut-chart',
  standalone: true,
  template: `
    <figure class="donut-card" (mouseleave)="activeIndex.set(null)">
      @if (title()) {
        <figcaption class="donut-title">{{ title() }}</figcaption>
      }
      <div class="donut-body">
        <div class="svg-wrap" [style.width.px]="size()" [style.height.px]="size()">
          <svg
            [attr.viewBox]="'0 0 120 120'"
            [attr.width]="size()"
            [attr.height]="size()"
            role="img"
            [attr.aria-label]="title() ?? 'Donut chart'"
          >
            <circle
              cx="60"
              cy="60"
              [attr.r]="radius"
              fill="none"
              stroke="var(--surface-muted)"
              [attr.stroke-width]="strokeWidth()"
            />
            @for (seg of segments(); track seg.label; let idx = $index) {
              <circle
                class="donut-seg"
                cx="60"
                cy="60"
                [attr.r]="radius"
                fill="none"
                [attr.stroke]="seg.color"
                [attr.stroke-width]="activeIndex() === idx ? strokeWidth() + 2.5 : strokeWidth()"
                [attr.stroke-dasharray]="seg.dashArray"
                [attr.stroke-dashoffset]="seg.dashOffset"
                [class.dimmed]="activeIndex() !== null && activeIndex() !== idx"
                transform="rotate(-90 60 60)"
                (mouseenter)="activeIndex.set(idx)"
              />
            }
          </svg>
          <div class="center-readout">
            <span class="center-value">{{ centerValue() }}</span>
            <span class="center-label">{{ centerLabel() }}</span>
          </div>
        </div>

        <ul class="legend">
          @for (seg of segments(); track seg.label; let idx = $index) {
            <li>
              <button
                type="button"
                class="legend-item"
                [class.active]="activeIndex() === idx"
                (mouseenter)="activeIndex.set(idx)"
                (focus)="activeIndex.set(idx)"
                (blur)="activeIndex.set(null)"
              >
                <span class="swatch" [style.background]="seg.color" aria-hidden="true"></span>
                <span class="legend-name">{{ seg.label }}</span>
                <span class="legend-pct">{{ seg.pct }}%</span>
              </button>
            </li>
          }
        </ul>
      </div>
    </figure>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .donut-card {
        margin: 0;
        padding: var(--space-5);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
      }
      .donut-title {
        margin-bottom: var(--space-4);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--text-secondary);
      }
      .donut-body {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-6);
      }
      .svg-wrap {
        position: relative;
        flex: none;
      }
      .donut-seg {
        cursor: pointer;
        transition: stroke-width var(--duration-fast) var(--ease-standard),
          opacity var(--duration-fast) var(--ease-standard);
      }
      .donut-seg.dimmed {
        opacity: 0.36;
      }
      .center-readout {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        pointer-events: none;
        padding: 16px;
      }
      .center-value {
        font-family: var(--font-display);
        font-size: var(--text-xl);
        font-weight: 500;
        letter-spacing: -0.02em;
        font-variant-numeric: tabular-nums;
        color: var(--foreground);
      }
      .center-label {
        margin-top: 2px;
        font-family: var(--font-body);
        font-size: var(--text-xs);
        color: var(--text-muted);
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .legend {
        flex: 1;
        min-width: 150px;
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .legend-item {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 6px 8px;
        border: 0;
        border-radius: 10px;
        background: transparent;
        cursor: pointer;
        font-family: var(--font-body);
        font-size: var(--text-sm);
        color: var(--text-secondary);
        transition: background-color var(--duration-fast) var(--ease-standard),
          color var(--duration-fast) var(--ease-standard);
      }
      .legend-item:hover,
      .legend-item.active {
        background: var(--surface-muted);
        color: var(--foreground);
      }
      .swatch {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        flex: none;
      }
      .legend-name {
        flex: 1;
        text-align: left;
      }
      .legend-pct {
        font-variant-numeric: tabular-nums;
        font-weight: 500;
        color: var(--foreground);
      }
    `,
  ],
})
export class ArcDonutChartComponent {
  readonly title = input<string | null>(null);
  readonly data = input.required<ReadonlyArray<ArcDonutDatum>>();
  readonly size = input<number>(156);
  readonly strokeWidth = input<number>(14);
  readonly unitPrefix = input<string>('');
  readonly unitSuffix = input<string>('');
  readonly totalLabel = input<string>('Total');

  readonly radius = 44;
  readonly circumference = 2 * Math.PI * this.radius;
  readonly activeIndex = signal<number | null>(null);

  readonly total = computed(() => this.data().reduce((sum, d) => sum + Math.max(0, d.value), 0));

  readonly segments = computed(() => {
    const tot = this.total() || 1;
    let offset = 0;
    const gap = this.data().length > 1 ? 2.5 : 0;

    return this.data().map((d, i) => {
      const val = Math.max(0, d.value);
      const frac = val / tot;
      const arcLen = Math.max(0, frac * this.circumference - gap);
      const seg = {
        label: d.label,
        value: val,
        pct: Math.round(frac * 100),
        color: d.color ?? SERIES_COLORS[i % SERIES_COLORS.length],
        dashArray: `${arcLen.toFixed(2)} ${(this.circumference - arcLen).toFixed(2)}`,
        dashOffset: (-offset).toFixed(2),
      };
      offset += frac * this.circumference;
      return seg;
    });
  });

  readonly centerValue = computed(() => {
    const idx = this.activeIndex();
    const val = idx !== null ? (this.segments()[idx]?.value ?? this.total()) : this.total();
    return `${this.unitPrefix()}${val.toLocaleString()}${this.unitSuffix()}`;
  });

  readonly centerLabel = computed(() => {
    const idx = this.activeIndex();
    return idx !== null ? (this.segments()[idx]?.label ?? this.totalLabel()) : this.totalLabel();
  });
}
