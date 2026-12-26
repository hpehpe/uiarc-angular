import { Component, computed, input, signal } from '@angular/core';

export interface ArcTreemapItem {
  label: string;
  value: number;
}

const SERIES = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];

@Component({
  selector: 'arc-treemap',
  standalone: true,
  template: `
    <figure class="card" (mouseleave)="hovered.set(null)">
      <figcaption class="head">
        <span class="title">{{ title() }}</span>
        <span class="readout">
          @if (hovered(); as h) {
            <strong>{{ h.label }}</strong> · {{ unitPrefix() }}{{ h.value.toLocaleString() }} ({{ h.pct }}%)
          } @else {
            Total: {{ unitPrefix() }}{{ total().toLocaleString() }}
          }
        </span>
      </figcaption>

      <div class="map" role="list">
        @for (tile of tiles(); track tile.label) {
          <button
            type="button"
            role="listitem"
            class="tile"
            [style.flex-grow]="tile.value"
            [style.background]="tile.color"
            [class.dimmed]="hovered() !== null && hovered()?.label !== tile.label"
            (mouseenter)="hovered.set(tile)"
            (focus)="hovered.set(tile)"
          >
            <span class="tile-lbl">{{ tile.label }}</span>
            <span class="tile-pct">{{ tile.pct }}%</span>
          </button>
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
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .title { font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .readout { font-size: var(--text-xs); color: var(--text-muted); font-variant-numeric: tabular-nums; }
      .readout strong { color: var(--foreground); }
      .map {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        min-height: 112px;
      }
      .tile {
        min-width: 72px;
        min-height: 54px;
        padding: 10px;
        border: 0;
        border-radius: 10px;
        color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: flex-start;
        text-align: left;
        cursor: pointer;
        transition: opacity var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .tile:hover { transform: scale(0.99); }
      .tile.dimmed { opacity: 0.42; }
      .tile-lbl { font-size: var(--text-xs); font-weight: 600; }
      .tile-pct { font-size: 11px; opacity: 0.9; font-variant-numeric: tabular-nums; }
    `,
  ],
})
export class ArcTreemapComponent {
  readonly title = input<string>('Treemap');
  readonly items = input.required<ReadonlyArray<ArcTreemapItem>>();
  readonly unitPrefix = input<string>('');

  readonly hovered = signal<(ArcTreemapItem & { pct: number }) | null>(null);
  readonly total = computed(() => this.items().reduce((s, i) => s + Math.max(0, i.value), 0));

  readonly tiles = computed(() => {
    const tot = this.total() || 1;
    return [...this.items()]
      .sort((a, b) => b.value - a.value)
      .map((item, idx) => ({
        ...item,
        pct: Math.round((Math.max(0, item.value) / tot) * 100),
        color: SERIES[idx % SERIES.length],
      }));
  });
}
