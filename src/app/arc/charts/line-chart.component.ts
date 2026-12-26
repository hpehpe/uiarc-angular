import { Component, computed, input, signal } from '@angular/core';

export interface ArcLineSeries {
  id: string;
  label: string;
  values: ReadonlyArray<number>;
  color?: string;
}

const SERIES = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];

@Component({
  selector: 'arc-line-chart',
  standalone: true,
  template: `
    <figure class="card" (mouseleave)="hoverIndex.set(null)">
      <figcaption class="head">
        <div>
          @if (title()) {
            <div class="title">{{ title() }}</div>
          }
          <div class="readout">
            @if (hoverIndex() !== null && labels()[hoverIndex()!]; as lbl) {
              <span class="active-lbl">{{ lbl }}</span>
            } @else {
              <span class="active-lbl">{{ subtitle() }}</span>
            }
          </div>
        </div>
        <div class="legend">
          @for (s of plottedSeries(); track s.id) {
            <span class="leg-item">
              <span class="dot" [style.background]="s.color"></span>
              <span>{{ s.label }}</span>
              @if (hoverIndex() !== null) {
                <strong class="leg-val">{{ unitPrefix() }}{{ (s.values[hoverIndex()!] ?? 0).toLocaleString() }}{{ unitSuffix() }}</strong>
              }
            </span>
          }
        </div>
      </figcaption>

      <svg class="svg" [attr.viewBox]="'0 0 ' + vbW + ' ' + vbH" role="img" [attr.aria-label]="title() ?? 'Line chart'">
        @for (y of gridY; track y) {
          <line [attr.x1]="padX" [attr.x2]="vbW - padX" [attr.y1]="y" [attr.y2]="y" stroke="var(--border-subtle)" stroke-width="1" />
        }

        @for (s of plottedSeries(); track s.id) {
          <path
            [attr.d]="s.path"
            fill="none"
            [attr.stroke]="s.color"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          @if (hoverIndex() !== null && s.points[hoverIndex()!]; as pt) {
            <circle [attr.cx]="pt.x" [attr.cy]="pt.y" r="3.8" [attr.fill]="s.color" stroke="var(--surface)" stroke-width="2" />
          }
        }

        @if (hoverX() !== null) {
          <line
            [attr.x1]="hoverX()"
            [attr.x2]="hoverX()"
            [attr.y1]="padTop"
            [attr.y2]="vbH - padBottom"
            stroke="var(--border-strong)"
            stroke-dasharray="3 3"
          />
        }

        @for (hit of hitBands(); track hit.index) {
          <rect
            [attr.x]="hit.x"
            [attr.y]="padTop"
            [attr.width]="hit.w"
            [attr.height]="vbH - padTop - padBottom"
            fill="transparent"
            class="hit"
            (mouseenter)="hoverIndex.set(hit.index)"
          />
        }
      </svg>

      <div class="x-axis">
        @for (lbl of labels(); track lbl) {
          <span>{{ lbl }}</span>
        }
      </div>
    </figure>
  `,
  styles: [
    `
      :host { display: block; }
      .card {
        margin: 0;
        padding: var(--space-5);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        font-family: var(--font-body);
      }
      .head {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 12px;
      }
      .title { font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .active-lbl { font-size: var(--text-xs); color: var(--text-muted); }
      .legend { display: flex; flex-wrap: wrap; gap: 10px; }
      .leg-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: var(--text-xs);
        color: var(--text-secondary);
      }
      .dot { width: 8px; height: 8px; border-radius: 50%; }
      .leg-val { color: var(--foreground); font-variant-numeric: tabular-nums; }
      .svg { width: 100%; height: auto; display: block; }
      .hit { cursor: crosshair; }
      .x-axis {
        display: flex;
        justify-content: space-between;
        margin-top: 6px;
        font-size: 11px;
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcLineChartComponent {
  readonly title = input<string | null>(null);
  readonly subtitle = input<string>('Hover to inspect');
  readonly labels = input.required<ReadonlyArray<string>>();
  readonly series = input.required<ReadonlyArray<ArcLineSeries>>();
  readonly unitPrefix = input<string>('');
  readonly unitSuffix = input<string>('');

  readonly vbW = 420;
  readonly vbH = 160;
  readonly padX = 14;
  readonly padTop = 12;
  readonly padBottom = 12;
  readonly gridY = [24, 64, 104, 144];

  readonly hoverIndex = signal<number | null>(null);

  private readonly bounds = computed(() => {
    const all = this.series().flatMap((s) => s.values);
    if (!all.length) return { min: 0, max: 1 };
    const min = Math.min(...all);
    const max = Math.max(...all);
    return { min, max: max === min ? min + 1 : max };
  });

  readonly plottedSeries = computed(() => {
    const { min, max } = this.bounds();
    const count = Math.max(this.labels().length, 2);
    const plotW = this.vbW - this.padX * 2;
    const plotH = this.vbH - this.padTop - this.padBottom;
    const step = plotW / (count - 1);

    return this.series().map((s, idx) => {
      const points = s.values.map((v, i) => ({
        x: +(this.padX + i * step).toFixed(1),
        y: +(this.padTop + plotH - ((v - min) / (max - min)) * plotH).toFixed(1),
      }));
      const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
      return {
        ...s,
        color: s.color ?? SERIES[idx % SERIES.length],
        points,
        path,
      };
    });
  });

  readonly hitBands = computed(() => {
    const n = this.labels().length;
    if (n === 0) return [];
    const plotW = this.vbW - this.padX * 2;
    const bandW = plotW / n;
    return Array.from({ length: n }, (_, index) => ({
      index,
      x: +(this.padX + index * bandW).toFixed(1),
      w: +bandW.toFixed(1),
    }));
  });

  readonly hoverX = computed(() => {
    const idx = this.hoverIndex();
    if (idx === null) return null;
    const first = this.plottedSeries()[0];
    return first?.points[idx]?.x ?? null;
  });
}
