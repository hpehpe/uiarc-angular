import { Component, computed, input } from '@angular/core';

export interface ArcRidgelineRow {
  label: string;
  values: ReadonlyArray<number>;
}

const SERIES = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];

@Component({
  selector: 'arc-ridgeline',
  standalone: true,
  template: `
    <figure class="card">
      @if (title()) {
        <figcaption class="title">{{ title() }}</figcaption>
      }
      <div class="rows">
        @for (row of plotted(); track row.label) {
          <div class="row">
            <span class="lbl">{{ row.label }}</span>
            <svg class="svg" viewBox="0 0 280 42" preserveAspectRatio="none" aria-hidden="true">
              <path [attr.d]="row.area" [attr.fill]="row.color" fill-opacity="0.22" />
              <path [attr.d]="row.line" fill="none" [attr.stroke]="row.color" stroke-width="1.75" stroke-linejoin="round" />
            </svg>
          </div>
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
      .title { margin-bottom: 12px; font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .rows { display: flex; flex-direction: column; }
      .row { display: grid; grid-template-columns: 88px 1fr; align-items: end; gap: 10px; margin-top: -10px; }
      .row:first-child { margin-top: 0; }
      .lbl { font-size: var(--text-xs); color: var(--text-secondary); padding-bottom: 4px; }
      .svg { width: 100%; height: 40px; display: block; }
    `,
  ],
})
export class ArcRidgelineComponent {
  readonly title = input<string | null>(null);
  readonly rows = input.required<ReadonlyArray<ArcRidgelineRow>>();

  readonly plotted = computed(() => {
    const allMax = Math.max(...this.rows().flatMap((r) => r.values), 1);
    return this.rows().map((row, idx) => {
      const vals = row.values;
      const step = vals.length > 1 ? 276 / (vals.length - 1) : 0;
      const pts = vals.map((v, i) => ({
        x: +(2 + i * step).toFixed(1),
        y: +(38 - (Math.max(0, v) / allMax) * 32).toFixed(1),
      }));
      const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
      const area = pts.length > 1 ? `${line} L${pts[pts.length - 1].x},40 L${pts[0].x},40 Z` : '';
      return { label: row.label, line, area, color: SERIES[idx % SERIES.length] };
    });
  });
}
