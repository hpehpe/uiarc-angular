import { Component, computed, input, signal } from '@angular/core';

export interface ArcSlopeItem {
  label: string;
  before: number;
  after: number;
}

const SERIES = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];

@Component({
  selector: 'arc-slope-chart',
  standalone: true,
  template: `
    <figure class="card" (mouseleave)="hovered.set(null)">
      <figcaption class="head">
        <span class="title">{{ title() }}</span>
        <div class="period-labels">
          <span>{{ beforeLabel() }}</span>
          <span>{{ afterLabel() }}</span>
        </div>
      </figcaption>

      <svg class="svg" viewBox="0 0 360 156" role="img" [attr.aria-label]="title()">
        <line x1="90" y1="12" x2="90" y2="144" stroke="var(--border)" />
        <line x1="270" y1="12" x2="270" y2="144" stroke="var(--border)" />

        @for (line of lines(); track line.label) {
          <g
            class="slope-group"
            [class.dimmed]="hovered() !== null && hovered() !== line.label"
            (mouseenter)="hovered.set(line.label)"
          >
            <line
              x1="90"
              [attr.y1]="line.y1"
              x2="270"
              [attr.y2]="line.y2"
              [attr.stroke]="line.color"
              stroke-width="2.2"
              stroke-linecap="round"
            />
            <circle cx="90" [attr.cy]="line.y1" r="4" [attr.fill]="line.color" />
            <circle cx="270" [attr.cy]="line.y2" r="4" [attr.fill]="line.color" />
            <text x="80" [attr.y]="line.y1 + 4" text-anchor="end" class="txt">{{ line.before }}{{ unit() }}</text>
            <text x="280" [attr.y]="line.y2 + 4" text-anchor="start" class="txt">{{ line.after }}{{ unit() }} · {{ line.label }}</text>
          </g>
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
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: 10px;
      }
      .title { font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .period-labels { display: flex; gap: 16px; font-size: var(--text-xs); color: var(--text-muted); }
      .svg { width: 100%; height: auto; display: block; }
      .slope-group { cursor: pointer; transition: opacity var(--duration-fast) var(--ease-standard); }
      .slope-group.dimmed { opacity: 0.28; }
      .txt { font-size: 11px; fill: var(--text-secondary); font-family: var(--font-body); }
    `,
  ],
})
export class ArcSlopeChartComponent {
  readonly title = input<string>('Comparison');
  readonly beforeLabel = input<string>('Before');
  readonly afterLabel = input<string>('After');
  readonly unit = input<string>('');
  readonly items = input.required<ReadonlyArray<ArcSlopeItem>>();

  readonly hovered = signal<string | null>(null);

  readonly lines = computed(() => {
    const vals = this.items().flatMap((i) => [i.before, i.after]);
    const min = Math.min(...vals, 0);
    const max = Math.max(...vals, 1);
    const span = max - min || 1;
    const mapY = (v: number) => +(140 - ((v - min) / span) * 120).toFixed(1);

    return this.items().map((item, idx) => ({
      ...item,
      y1: mapY(item.before),
      y2: mapY(item.after),
      color: SERIES[idx % SERIES.length],
    }));
  });
}
