import { Component, input } from '@angular/core';

export type ArcStatusState = 'online' | 'busy' | 'away' | 'degraded' | 'offline';

@Component({
  selector: 'arc-status-dot',
  standalone: true,
  template: `
    <span class="arc-status" [attr.data-state]="state()" role="status">
      <span class="dot-wrap" aria-hidden="true">
        @if (pulse() && (state() === 'online' || state() === 'degraded')) {
          <span class="ring"></span>
        }
        <span class="core"></span>
      </span>
      @if (label()) {
        <span class="label">{{ label() }}</span>
      }
    </span>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
      }
      .arc-status {
        --status-color: var(--text-muted);
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        color: var(--text-secondary);
      }
      .arc-status[data-state='online'] { --status-color: var(--success); }
      .arc-status[data-state='busy'] { --status-color: var(--danger); }
      .arc-status[data-state='away'] { --status-color: var(--warning); }
      .arc-status[data-state='degraded'] { --status-color: var(--warning); }
      .arc-status[data-state='offline'] { --status-color: var(--text-muted); }

      .dot-wrap {
        position: relative;
        display: inline-flex;
        width: 8px;
        height: 8px;
        align-items: center;
        justify-content: center;
      }
      .core {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--status-color);
      }
      .arc-status[data-state='offline'] .core {
        background: transparent;
        border: 1.5px solid var(--status-color);
      }
      .ring {
        position: absolute;
        inset: -3px;
        border-radius: 50%;
        background: color-mix(in oklab, var(--status-color) 28%, transparent);
        animation: arc-status-pulse 2.2s var(--ease-standard) infinite;
      }
      @keyframes arc-status-pulse {
        0%, 100% {
          transform: scale(0.85);
          opacity: 0.75;
        }
        50% {
          transform: scale(1.25);
          opacity: 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .ring {
          animation: none;
          opacity: 0.35;
        }
      }
    `,
  ],
})
export class ArcStatusDotComponent {
  readonly state = input<ArcStatusState>('online');
  readonly label = input<string | null>(null);
  readonly pulse = input<boolean>(true);
}
