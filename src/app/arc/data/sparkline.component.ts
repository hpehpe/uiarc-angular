import { Component, computed, input } from '@angular/core';

let nextSparklineId = 0;

@Component({
  selector: 'arc-sparkline',
  standalone: true,
  template: `
    <svg
      class="arc-sparkline"
      [attr.viewBox]="'0 0 ' + width() + ' ' + height()"
      [attr.width]="width()"
      [attr.height]="height()"
      role="img"
      [attr.aria-label]="ariaLabel()"
    >
      @if (points().length > 1) {
        <defs>
          <linearGradient [attr.id]="gradientId" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" [attr.stop-color]="strokeColor()" stop-opacity="0.24" />
            <stop offset="100%" [attr.stop-color]="strokeColor()" stop-opacity="0" />
          </linearGradient>
        </defs>
        @if (showArea()) {
          <path class="area" [attr.d]="areaPath()" [attr.fill]="'url(#' + gradientId + ')'" />
        }
        <path
          class="line"
          [attr.d]="linePath()"
          fill="none"
          [attr.stroke]="strokeColor()"
          [attr.stroke-width]="strokeWidth()"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        @if (showEndDot() && lastPoint(); as lp) {
          <circle [attr.cx]="lp.x" [attr.cy]="lp.y" r="2.75" [attr.fill]="strokeColor()" />
        }
      }
    </svg>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
      }
      .arc-sparkline {
        display: block;
        overflow: visible;
      }
    `,
  ],
})
export class ArcSparklineComponent {
  readonly data = input<ReadonlyArray<number>>([]);
  readonly width = input<number>(112);
  readonly height = input<number>(32);
  readonly strokeWidth = input<number>(1.75);
  readonly color = input<string | null>(null);
  readonly showArea = input<boolean>(true);
  readonly showEndDot = input<boolean>(true);
  readonly ariaLabel = input<string>('Trend sparkline');

  readonly gradientId = `arc-spark-grad-${++nextSparklineId}`;

  readonly strokeColor = computed(() => this.color() ?? 'var(--series-1)');

  readonly points = computed(() => {
    const vals = this.data();
    if (vals.length === 0) return [];
    const w = this.width();
    const h = this.height();
    const pad = 3;
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const span = max - min || 1;
    const stepX = vals.length > 1 ? (w - pad * 2) / (vals.length - 1) : 0;

    return vals.map((v, i) => ({
      x: +(pad + i * stepX).toFixed(2),
      y: +(h - pad - ((v - min) / span) * (h - pad * 2)).toFixed(2),
    }));
  });

  readonly linePath = computed(() => {
    const pts = this.points();
    if (pts.length < 2) return '';
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  });

  readonly areaPath = computed(() => {
    const pts = this.points();
    if (pts.length < 2) return '';
    const first = pts[0];
    const last = pts[pts.length - 1];
    const baseline = this.height();
    return `${this.linePath()} L${last.x},${baseline} L${first.x},${baseline} Z`;
  });

  readonly lastPoint = computed(() => {
    const pts = this.points();
    return pts.length > 0 ? pts[pts.length - 1] : null;
  });
}
