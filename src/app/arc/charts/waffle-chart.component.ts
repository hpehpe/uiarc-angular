import { Component, computed, input } from '@angular/core';

export interface ArcWaffleSegment {
  label: string;
  value: number;
  color?: string;
}

const SERIES = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];

@Component({
  selector: 'arc-waffle-chart',
  standalone: true,
  template: `
    <figure class="card">
      @if (title()) {
        <figcaption class="title">{{ title() }}</figcaption>
      }
      <div class="body">
        <div class="grid" role="img" [attr.aria-label]="title() ?? 'Waffle chart'">
          @for (cell of cells(); track $index) {
            <span class="sq" [style.background]="cell"></span>
          }
        </div>
        <div class="legend">
          @for (seg of annotated(); track seg.label) {
            <div class="leg">
              <span class="dot" [style.background]="seg.color"></span>
              <span class="name">{{ seg.label }}</span>
              <span class="pct">{{ seg.pct }}%</span>
            </div>
          }
        </div>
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
      .title { margin-bottom: 12px; font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .body { display: flex; flex-wrap: wrap; align-items: center; gap: 18px; }
      .grid {
        display: grid;
        grid-template-columns: repeat(10, 12px);
        gap: 3px;
      }
      .sq { width: 12px; height: 12px; border-radius: 3px; }
      .legend { display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 130px; }
      .leg { display: flex; align-items: center; gap: 7px; font-size: var(--text-xs); color: var(--text-secondary); }
      .dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
      .name { flex: 1; }
      .pct { font-weight: 600; color: var(--foreground); font-variant-numeric: tabular-nums; }
    `,
  ],
})
export class ArcWaffleChartComponent {
  readonly title = input<string | null>(null);
  readonly segments = input.required<ReadonlyArray<ArcWaffleSegment>>();

  readonly annotated = computed(() => {
    const total = this.segments().reduce((s, d) => s + Math.max(0, d.value), 0) || 1;
    return this.segments().map((s, idx) => ({
      label: s.label,
      value: Math.max(0, s.value),
      pct: Math.round((Math.max(0, s.value) / total) * 100),
      color: s.color ?? SERIES[idx % SERIES.length],
    }));
  });

  readonly cells = computed(() => {
    const out: string[] = [];
    for (const seg of this.annotated()) {
      for (let i = 0; i < seg.pct && out.length < 100; i++) out.push(seg.color);
    }
    while (out.length < 100) out.push('var(--surface-muted)');
    return out;
  });
}
