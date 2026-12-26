import { Component, computed, input, signal } from '@angular/core';

export interface ArcHeatmapDay {
  date: string;
  count: number;
}

@Component({
  selector: 'arc-activity-heatmap',
  standalone: true,
  template: `
    <figure class="card" (mouseleave)="hovered.set(null)">
      <figcaption class="head">
        <span class="title">{{ title() }}</span>
        <span class="readout">
          @if (hovered(); as h) {
            <strong>{{ h.count }}</strong> on {{ h.date }}
          } @else {
            Total: <strong>{{ totalCount() }}</strong>
          }
        </span>
      </figcaption>

      <div class="grid" [style.grid-template-columns]="'repeat(' + columns() + ', 1fr)'" role="grid">
        @for (cell of normalized(); track cell.date) {
          <button
            type="button"
            class="cell"
            [attr.data-level]="cell.level"
            [attr.aria-label]="cell.date + ': ' + cell.count"
            (mouseenter)="hovered.set(cell)"
            (focus)="hovered.set(cell)"
          ></button>
        }
      </div>

      <div class="legend">
        <span>Less</span>
        <span class="swatch" data-level="0"></span>
        <span class="swatch" data-level="1"></span>
        <span class="swatch" data-level="2"></span>
        <span class="swatch" data-level="3"></span>
        <span class="swatch" data-level="4"></span>
        <span>More</span>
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
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .title { font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .readout { font-size: var(--text-xs); color: var(--text-muted); font-variant-numeric: tabular-nums; }
      .readout strong { color: var(--foreground); }
      .grid { display: grid; gap: 4px; }
      .cell,
      .swatch {
        aspect-ratio: 1;
        border-radius: 4px;
        border: 0;
        padding: 0;
        background: var(--surface-muted);
      }
      .cell {
        width: 100%;
        cursor: pointer;
        transition: transform var(--duration-instant) var(--ease-spring);
      }
      .cell:hover { transform: scale(1.16); }
      [data-level='1'] { background: color-mix(in oklab, var(--series-1) 24%, var(--surface-muted)); }
      [data-level='2'] { background: color-mix(in oklab, var(--series-1) 48%, var(--surface-muted)); }
      [data-level='3'] { background: color-mix(in oklab, var(--series-1) 74%, var(--surface-muted)); }
      [data-level='4'] { background: var(--series-1); }
      .legend {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 4px;
        margin-top: 10px;
        font-size: 11px;
        color: var(--text-muted);
      }
      .swatch { width: 11px; height: 11px; }
    `,
  ],
})
export class ArcActivityHeatmapComponent {
  readonly title = input<string>('Activity');
  readonly days = input.required<ReadonlyArray<ArcHeatmapDay>>();
  readonly columns = input<number>(14);

  readonly hovered = signal<ArcHeatmapDay | null>(null);

  readonly totalCount = computed(() => this.days().reduce((s, d) => s + d.count, 0));

  readonly normalized = computed(() => {
    const max = Math.max(...this.days().map((d) => d.count), 1);
    return this.days().map((d) => {
      const ratio = d.count / max;
      const level = d.count <= 0 ? 0 : ratio < 0.25 ? 1 : ratio < 0.5 ? 2 : ratio < 0.75 ? 3 : 4;
      return { ...d, level };
    });
  });
}
