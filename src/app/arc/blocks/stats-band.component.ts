import { Component, input } from '@angular/core';

export interface ArcStatBandItem {
  label: string;
  value: string;
  detail?: string;
}

@Component({
  selector: 'arc-stats-band',
  standalone: true,
  template: `
    <section class="band" [class.soft]="surface() === 'soft'" [attr.aria-label]="ariaLabel()">
      @if (heading()) {
        <h2 class="heading">{{ heading() }}</h2>
      }
      <dl class="grid">
        @for (item of items(); track item.label) {
          <div class="stat">
            <dt class="lbl">{{ item.label }}</dt>
            <dd class="val">{{ item.value }}</dd>
            @if (item.detail) {
              <dd class="detail">{{ item.detail }}</dd>
            }
          </div>
        }
      </dl>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .band {
        padding: var(--space-6);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        font-family: var(--font-body);
      }
      .band.soft {
        background: var(--arc-gradient-soft);
        box-shadow: none;
      }
      .heading {
        margin: 0 0 var(--space-5);
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--text-secondary);
      }
      .grid {
        margin: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        gap: var(--space-5);
      }
      .stat {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding-left: var(--space-4);
        border-left: 1px solid var(--border);
      }
      .stat:first-child { padding-left: 0; border-left: 0; }
      .lbl { font-size: var(--text-xs); font-weight: 500; color: var(--text-muted); }
      .val {
        margin: 0;
        font-family: var(--font-display);
        font-size: var(--text-3xl);
        font-weight: 500;
        letter-spacing: -0.025em;
        font-variant-numeric: tabular-nums;
        color: var(--foreground);
      }
      .detail { margin: 0; font-size: var(--text-xs); color: var(--text-secondary); }
    `,
  ],
})
export class ArcStatsBandBlockComponent {
  readonly heading = input<string | null>(null);
  readonly items = input.required<ReadonlyArray<ArcStatBandItem>>();
  readonly surface = input<'default' | 'soft'>('default');
  readonly ariaLabel = input<string>('Key statistics');
}
