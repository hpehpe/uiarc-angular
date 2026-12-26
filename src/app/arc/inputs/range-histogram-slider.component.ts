import { Component, computed, input, model } from '@angular/core';

export interface ArcNumericRange {
  min: number;
  max: number;
}

@Component({
  selector: 'arc-range-histogram-slider',
  standalone: true,
  template: `
    <div class="rhs">
      <div class="head">
        <span class="lbl">{{ label() }}</span>
        <span class="val">{{ unitPrefix() }}{{ range().min }} — {{ unitPrefix() }}{{ range().max }}</span>
      </div>

      <div class="bars" aria-hidden="true">
        @for (bar of bars(); track $index) {
          <span class="bar" [style.height.%]="bar.height" [class.in]="bar.inRange"></span>
        }
      </div>

      <div class="sliders">
        <input
          type="range"
          [min]="min()"
          [max]="max()"
          [step]="step()"
          [value]="range().min"
          aria-label="Minimum value"
          (input)="onMin($event)"
        />
        <input
          type="range"
          [min]="min()"
          [max]="max()"
          [step]="step()"
          [value]="range().max"
          aria-label="Maximum value"
          (input)="onMax($event)"
        />
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .rhs { font-family: var(--font-body); }
      .head { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: var(--text-xs); }
      .lbl { font-weight: 500; color: var(--foreground); }
      .val { color: var(--text-secondary); font-variant-numeric: tabular-nums; }
      .bars {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        align-items: end;
        gap: 3px;
        height: 48px;
        margin-bottom: 8px;
      }
      .bar {
        border-radius: 3px 3px 0 0;
        background: var(--border);
        transition: background-color var(--duration-fast) var(--ease-standard);
      }
      .bar.in { background: var(--series-1); }
      .sliders { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
      .sliders input { width: 100%; accent-color: var(--accent); }
    `,
  ],
})
export class ArcRangeHistogramSliderComponent {
  readonly label = input<string>('Range');
  readonly bins = input.required<ReadonlyArray<number>>();
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly unitPrefix = input<string>('');
  readonly range = model<ArcNumericRange>({ min: 20, max: 80 });

  readonly bars = computed(() => {
    const raw = this.bins();
    const peak = Math.max(...raw, 1);
    const span = Math.max(0.0001, this.max() - this.min());
    const r = this.range();
    return raw.map((v, i) => {
      const bucketVal = this.min() + ((i + 0.5) / Math.max(1, raw.length)) * span;
      return {
        height: Math.max(8, Math.round((v / peak) * 100)),
        inRange: bucketVal >= r.min && bucketVal <= r.max,
      };
    });
  });

  onMin(event: Event): void {
    const v = Number((event.target as HTMLInputElement).value);
    this.range.update((r) => ({ min: Math.min(v, r.max), max: r.max }));
  }

  onMax(event: Event): void {
    const v = Number((event.target as HTMLInputElement).value);
    this.range.update((r) => ({ min: r.min, max: Math.max(v, r.min) }));
  }
}
