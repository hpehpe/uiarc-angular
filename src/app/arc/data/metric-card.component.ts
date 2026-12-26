import { Component, computed, input } from '@angular/core';
import { ArcSparklineComponent } from './sparkline.component';

@Component({
  selector: 'arc-metric-card',
  standalone: true,
  imports: [ArcSparklineComponent],
  template: `
    <article class="metric-card">
      <div class="metric-top">
        <span class="metric-label">{{ label() }}</span>
        @if (delta()) {
          <span
            class="delta-pill"
            [class.positive]="resolvedTrend() === 'up'"
            [class.negative]="resolvedTrend() === 'down'"
          >
            @if (resolvedTrend() === 'up') {
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M2 6.5L5 3.5L8 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            } @else if (resolvedTrend() === 'down') {
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            }
            {{ delta() }}
          </span>
        }
      </div>

      <div class="metric-main">
        <div class="metric-value-group">
          <div class="metric-value">{{ value() }}</div>
          @if (caption()) {
            <div class="metric-caption">{{ caption() }}</div>
          }
        </div>

        @if (sparkline().length > 1) {
          <arc-sparkline
            [data]="sparkline()"
            [width]="96"
            [height]="32"
            [color]="sparklineColor()"
            [ariaLabel]="label() + ' trend'"
          />
        }
      </div>
    </article>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .metric-card {
        display: flex;
        flex-direction: column;
        gap: var(--space-3);
        padding: var(--space-5);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
      }
      .metric-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-2);
      }
      .metric-label {
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--text-secondary);
      }
      .delta-pill {
        --delta-ink: var(--text-secondary);
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 2px 8px;
        border-radius: var(--radius-pill);
        border: 1px solid color-mix(in oklab, var(--delta-ink) var(--v2-edge, 18%), var(--surface));
        background: color-mix(in oklab, var(--delta-ink) var(--v2-tint, 7%), var(--surface));
        color: var(--delta-ink);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .delta-pill.positive {
        --delta-ink: var(--success);
      }
      .delta-pill.negative {
        --delta-ink: var(--danger);
      }
      .metric-main {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: var(--space-3);
      }
      .metric-value-group {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .metric-value {
        font-family: var(--font-display);
        font-size: var(--text-3xl);
        font-weight: 500;
        line-height: 1.1;
        letter-spacing: -0.025em;
        font-variant-numeric: tabular-nums;
        color: var(--foreground);
      }
      .metric-caption {
        font-family: var(--font-body);
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcMetricCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly delta = input<string | null>(null);
  readonly trend = input<'up' | 'down' | 'flat' | null>(null);
  readonly caption = input<string | null>(null);
  readonly sparkline = input<ReadonlyArray<number>>([]);

  readonly resolvedTrend = computed<'up' | 'down' | 'flat'>(() => {
    const explicit = this.trend();
    if (explicit) return explicit;
    const d = this.delta()?.trim() ?? '';
    if (d.startsWith('+')) return 'up';
    if (d.startsWith('-')) return 'down';
    return 'flat';
  });

  readonly sparklineColor = computed(() => {
    const t = this.resolvedTrend();
    if (t === 'up') return 'var(--success)';
    if (t === 'down') return 'var(--danger)';
    return 'var(--series-1)';
  });
}
