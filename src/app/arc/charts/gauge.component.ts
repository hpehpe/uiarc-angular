import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'arc-gauge',
  standalone: true,
  template: `
    <figure class="card">
      <svg class="svg" viewBox="0 0 180 108" role="img" [attr.aria-label]="label() + ': ' + value() + unit()">
        <path
          d="M 20 94 A 70 70 0 0 1 160 94"
          fill="none"
          stroke="var(--surface-muted)"
          stroke-width="14"
          stroke-linecap="round"
        />
        <path
          d="M 20 94 A 70 70 0 0 1 160 94"
          fill="none"
          [attr.stroke]="strokeColor()"
          stroke-width="14"
          stroke-linecap="round"
          [attr.stroke-dasharray]="arcLength"
          [attr.stroke-dashoffset]="dashOffset()"
          class="arc-fill"
        />
      </svg>
      <div class="readout">
        <span class="val">{{ value() }}{{ unit() }}</span>
        <figcaption class="lbl">{{ label() }}</figcaption>
      </div>
    </figure>
  `,
  styles: [
    `
      :host { display: inline-block; }
      .card {
        position: relative;
        margin: 0;
        width: 210px;
        padding: var(--space-4);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        text-align: center;
        font-family: var(--font-body);
      }
      .svg { width: 100%; height: auto; display: block; }
      .arc-fill { transition: stroke-dashoffset var(--duration-spring) var(--ease-spring); }
      .readout { margin-top: -32px; }
      .val {
        display: block;
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--foreground);
      }
      .lbl { font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px; }
    `,
  ],
})
export class ArcGaugeComponent {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly unit = input<string>('%');
  readonly tone = input<'auto' | 'accent' | 'success' | 'warning' | 'danger'>('auto');

  readonly arcLength = Math.PI * 70;

  readonly ratio = computed(() => {
    const span = Math.max(0.0001, this.max() - this.min());
    return Math.max(0, Math.min(1, (this.value() - this.min()) / span));
  });

  readonly dashOffset = computed(() => +(this.arcLength * (1 - this.ratio())).toFixed(2));

  readonly strokeColor = computed(() => {
    const t = this.tone();
    if (t === 'accent') return 'var(--series-1)';
    if (t === 'success') return 'var(--success)';
    if (t === 'warning') return 'var(--warning)';
    if (t === 'danger') return 'var(--danger)';
    const r = this.ratio();
    if (r >= 0.85) return 'var(--danger)';
    if (r >= 0.65) return 'var(--warning)';
    return 'var(--series-1)';
  });
}
