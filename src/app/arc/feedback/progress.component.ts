import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'arc-progress',
  standalone: true,
  template: `
    <div class="prog-root">
      @if (label() || showPercent()) {
        <div class="prog-head">
          <span class="label">{{ label() }}</span>
          @if (showPercent()) {
            <span class="pct">{{ clamped() }}%</span>
          }
        </div>
      }
      <div
        class="track"
        role="progressbar"
        [attr.aria-valuenow]="clamped()"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div class="fill" [attr.data-tone]="tone()" [style.width.%]="clamped()"></div>
      </div>
    </div>
  `,
  styles: [
    `
      .prog-root {
        display: grid;
        gap: 6px;
      }
      .prog-head {
        display: flex;
        justify-content: space-between;
        font-size: var(--text-xs);
      }
      .label {
        font-weight: 500;
        color: var(--foreground);
      }
      .pct {
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
      }
      .track {
        height: 8px;
        border-radius: var(--radius-pill);
        background: var(--control-track);
        overflow: hidden;
      }
      .fill {
        height: 100%;
        border-radius: inherit;
        background: var(--accent);
        transition: width var(--duration-considered) var(--ease-spring);
      }
      .fill[data-tone='success'] {
        background: var(--success);
      }
      .fill[data-tone='warning'] {
        background: var(--warning);
      }
      .fill[data-tone='danger'] {
        background: var(--danger);
      }
    `,
  ],
})
export class ArcProgressComponent {
  readonly value = input<number>(0);
  readonly label = input<string>('');
  readonly showPercent = input<boolean>(true);
  readonly tone = input<'accent' | 'success' | 'warning' | 'danger'>('accent');

  readonly clamped = computed(() => Math.max(0, Math.min(100, Math.round(this.value()))));
}
