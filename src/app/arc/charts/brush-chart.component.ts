import { Component, computed, input, model } from '@angular/core';

export interface ArcBrushPoint {
  label: string;
  value: number;
}

export interface ArcBrushWindow {
  start: number;
  end: number;
}

@Component({
  selector: 'arc-brush-chart',
  standalone: true,
  template: `
    <figure class="card">
      <figcaption class="head">
        <div>
          @if (title()) {
            <div class="title">{{ title() }}</div>
          }
          <div class="sub">{{ windowSummary() }}</div>
        </div>
        <div class="stat">{{ unitPrefix() }}{{ windowTotal().toLocaleString() }}</div>
      </figcaption>

      <svg class="svg" viewBox="0 0 420 110" role="img" [attr.aria-label]="title() ?? 'Brush chart'">
        <path [attr.d]="areaPath()" fill="var(--series-1)" fill-opacity="0.16" />
        <path [attr.d]="linePath()" fill="none" stroke="var(--series-1)" stroke-width="2" stroke-linejoin="round" />

        <rect x="0" y="0" [attr.width]="selectionLeft()" height="110" fill="var(--surface)" fill-opacity="0.62" />
        <rect [attr.x]="selectionRight()" y="0" [attr.width]="420 - selectionRight()" height="110" fill="var(--surface)" fill-opacity="0.62" />
        <rect
          [attr.x]="selectionLeft()"
          y="2"
          [attr.width]="Math.max(4, selectionRight() - selectionLeft())"
          height="106"
          fill="none"
          stroke="var(--accent)"
          stroke-width="1.5"
          rx="4"
        />
      </svg>

      <div class="controls">
        <label class="ctl">
          <span>From</span>
          <input
            type="range"
            [min]="0"
            [max]="maxIndex()"
            [value]="safeWindow().start"
            (input)="onStart($event)"
          />
        </label>
        <label class="ctl">
          <span>To</span>
          <input
            type="range"
            [min]="0"
            [max]="maxIndex()"
            [value]="safeWindow().end"
            (input)="onEnd($event)"
          />
        </label>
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
        gap: 10px;
        margin-bottom: 10px;
      }
      .title { font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .sub { font-size: var(--text-xs); color: var(--text-muted); }
      .stat {
        font-family: var(--font-display);
        font-size: var(--text-xl);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .svg { width: 100%; height: auto; display: block; border-radius: 8px; }
      .controls {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        margin-top: 10px;
      }
      .ctl {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
      .ctl input { flex: 1; accent-color: var(--accent); }
    `,
  ],
})
export class ArcBrushChartComponent {
  protected readonly Math = Math;

  readonly title = input<string | null>(null);
  readonly data = input.required<ReadonlyArray<ArcBrushPoint>>();
  readonly unitPrefix = input<string>('');
  readonly window = model<ArcBrushWindow>({ start: 0, end: 5 });

  readonly maxIndex = computed(() => Math.max(0, this.data().length - 1));

  readonly safeWindow = computed(() => {
    const max = this.maxIndex();
    const w = this.window();
    const s = Math.max(0, Math.min(w.start, max));
    const e = Math.max(s, Math.min(w.end, max));
    return { start: s, end: e };
  });

  readonly points = computed(() => {
    const d = this.data();
    if (!d.length) return [];
    const max = Math.max(...d.map((p) => p.value), 1);
    const min = Math.min(...d.map((p) => p.value), 0);
    const span = max - min || 1;
    const step = d.length > 1 ? 404 / (d.length - 1) : 0;
    return d.map((p, i) => ({
      x: +(8 + i * step).toFixed(1),
      y: +(100 - ((p.value - min) / span) * 86).toFixed(1),
    }));
  });

  readonly linePath = computed(() =>
    this.points().map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' '),
  );

  readonly areaPath = computed(() => {
    const pts = this.points();
    if (pts.length < 2) return '';
    return `${this.linePath()} L${pts[pts.length - 1].x},106 L${pts[0].x},106 Z`;
  });

  readonly selectionLeft = computed(() => this.points()[this.safeWindow().start]?.x ?? 8);
  readonly selectionRight = computed(() => this.points()[this.safeWindow().end]?.x ?? 412);

  readonly windowTotal = computed(() => {
    const { start, end } = this.safeWindow();
    return this.data()
      .slice(start, end + 1)
      .reduce((acc, p) => acc + p.value, 0);
  });

  readonly windowSummary = computed(() => {
    const d = this.data();
    const { start, end } = this.safeWindow();
    if (!d.length) return 'No data';
    return `${d[start]?.label ?? ''} — ${d[end]?.label ?? ''}`;
  });

  onStart(event: Event): void {
    const v = Number((event.target as HTMLInputElement).value);
    const cur = this.safeWindow();
    this.window.set({ start: Math.min(v, cur.end), end: cur.end });
  }

  onEnd(event: Event): void {
    const v = Number((event.target as HTMLInputElement).value);
    const cur = this.safeWindow();
    this.window.set({ start: cur.start, end: Math.max(v, cur.start) });
  }
}
