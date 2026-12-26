import { Component, inject } from '@angular/core';
import { ArcToastService } from './toast.service';

@Component({
  selector: 'arc-toast-stack',
  standalone: true,
  template: `
    <div class="toast-region" aria-live="polite" aria-atomic="false">
      @for (t of toastService.toasts(); track t.id) {
        <div class="toast-card" [attr.data-tone]="t.tone" role="status">
          <span class="dot" aria-hidden="true"></span>
          <div class="toast-body">
            <strong>{{ t.title }}</strong>
            @if (t.description) {
              <p>{{ t.description }}</p>
            }
          </div>
          <button type="button" class="close" aria-label="Dismiss toast" (click)="toastService.dismiss(t.id)">✕</button>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .toast-region {
        position: fixed;
        right: var(--space-5);
        bottom: var(--space-5);
        z-index: 80;
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        width: min(360px, calc(100vw - 2rem));
        pointer-events: none;
      }
      .toast-card {
        --t-ink: var(--foreground);
        pointer-events: auto;
        display: flex;
        align-items: flex-start;
        gap: var(--space-3);
        padding: var(--space-3) var(--space-4);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface-raised);
        color: var(--foreground);
        box-shadow: var(--shadow-floating);
        animation: arc-toast-in var(--duration-spring) var(--ease-spring) both;
      }
      .toast-card[data-tone='info'] {
        --t-ink: var(--info);
      }
      .toast-card[data-tone='success'] {
        --t-ink: var(--success);
      }
      .toast-card[data-tone='warning'] {
        --t-ink: var(--warning);
      }
      .toast-card[data-tone='danger'] {
        --t-ink: var(--danger);
      }
      .dot {
        width: 8px;
        height: 8px;
        margin-top: 6px;
        flex: none;
        border-radius: 50%;
        background: var(--t-ink);
      }
      .toast-body {
        flex: 1;
        font-size: var(--text-sm);
      }
      .toast-body p {
        margin: 2px 0 0;
        font-size: var(--text-xs);
        color: var(--text-secondary);
      }
      .close {
        border: 0;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
      }
      @keyframes arc-toast-in {
        from {
          opacity: 0;
          transform: translateY(10px) scale(0.96);
        }
      }
    `,
  ],
})
export class ArcToastStackComponent {
  readonly toastService = inject(ArcToastService);
}
