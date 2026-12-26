import { Component, computed, input, signal } from '@angular/core';

export interface ArcStreamSeries {
  label: string;
  values: ReadonlyArray<number>;
}

const SERIES = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];

@Component({
  selector: 'arc-streamgraph',
  standalone: true,
  template: `
    <figure class="card" (mouseleave)="hovered.set(null)">
      <figcaption class="head">
        <span class="title">{{ title() }}</span>
        <div class="legend">
          @for (layer of layers(); track layer.label) {
            <span class="leg" [class.dimmed]="hovered() !== null && hovered() !== layer.label">
              <span class="dot" [style.background]="layer.color"></span>
              <span>{{ layer.label }}</span>
            </span>
          }
        </div>
      </figcaption>

      <svg class="svg" viewBox="0 0 400 140" role="img" [attr.aria-label]="title()">
        @for (layer of layers(); track layer.label) {
          <path
            [attr.d]="layer.path"
            [attr.fill]="layer.color"
            class="band"
            [class.dimmed]="hovered() !== null && hovered() !== layer.label"
            (mouseenter)="hovered.set(layer.label)"
          />
        }
      </svg>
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
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 10px;
      }
      .title { font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .legend { display: flex; flex-wrap: wrap; gap: 10px; }
      .leg { display: inline-flex; align-items: center; gap: 5px; font-size: var(--text-xs); color: var(--text-secondary); }
      .dot { width: 8px; height: 8px; border-radius: 50%; }
      .svg { width: 100%; height: auto; display: block; }
      .band { opacity: 0.85; cursor: pointer; transition: opacity var(--duration-fast) var(--ease-standard); }
      .dimmed { opacity: 0.25; }
    `,
  ],
})
export class ArcStreamgraphComponent {
  readonly title = input<string>('Streamgraph');
  readonly series = input.required<ReadonlyArray<ArcStreamSeries>>();

  readonly hovered = signal<string | null>(null);

  readonly layers = computed(() => {
    const list = this.series();
    if (!list.length) return [];
    const n = Math.max(...list.map((s) => s.values.length), 2);
    const colTotals = Array.from({ length: n }, (_, i) =>
      list.reduce((sum, s) => sum + Math.max(0, s.values[i] ?? 0), 0),
    );
    const maxTotal = Math.max(...colTotals, 1);
    const stepX = 392 / (n - 1);

    const running = new Array<number>(n).fill(0);
    return list.map((s, idx) => {
      const topPts: Array<{ x: number; y: number }> = [];
      const botPts: Array<{ x: number; y: number }> = [];

      for (let i = 0; i < n; i++) {
        const val = Math.max(0, s.values[i] ?? 0);
        const offset = (maxTotal - colTotals[i]) / 2;
        const y0 = 132 - ((offset + running[i]) / maxTotal) * 120;
        const y1 = 132 - ((offset + running[i] + val) / maxTotal) * 120;
        const x = +(4 + i * stepX).toFixed(1);
        botPts.push({ x, y: +y0.toFixed(1) });
        topPts.push({ x, y: +y1.toFixed(1) });
        running[i] += val;
      }

      const fwd = topPts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
      const back = [...botPts].reverse().map((p) => `L${p.x},${p.y}`).join(' ');
      return {
        label: s.label,
        color: SERIES[idx % SERIES.length],
        path: `${fwd} ${back} Z`,
      };
    });
  });
}
