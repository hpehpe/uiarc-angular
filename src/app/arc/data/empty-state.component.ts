import { Component, input } from '@angular/core';

@Component({
  selector: 'arc-empty-state',
  standalone: true,
  template: `
    <div class="empty-state" [class.compact]="compact()">
      <div class="icon-badge" aria-hidden="true">
        <ng-content select="[arcEmptyIcon]">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="3" y="4.5" width="14" height="11" rx="2.5" stroke="currentColor" stroke-width="1.5" />
            <path d="M3 11.5H7.2L8.4 13H11.6L12.8 11.5H17" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
          </svg>
        </ng-content>
      </div>
      <h3 class="empty-title">{{ title() }}</h3>
      @if (description()) {
        <p class="empty-desc">{{ description() }}</p>
      }
      <div class="empty-actions">
        <ng-content />
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: var(--space-12) var(--space-6);
        border: 1px dashed var(--border-strong);
        border-radius: var(--radius-panel);
        background: var(--surface-muted);
      }
      .empty-state.compact {
        padding: var(--space-8) var(--space-5);
      }
      .icon-badge {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        margin-bottom: var(--space-3);
        border-radius: var(--radius-control);
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text-secondary);
        box-shadow: var(--shadow-resting);
      }
      .empty-title {
        margin: 0;
        font-family: var(--font-body);
        font-size: var(--text-lg);
        font-weight: 500;
        color: var(--foreground);
      }
      .empty-desc {
        margin: 6px 0 0;
        max-width: 38ch;
        font-family: var(--font-body);
        font-size: var(--text-sm);
        line-height: var(--leading-body);
        color: var(--text-secondary);
      }
      .empty-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--space-2);
        margin-top: var(--space-4);
      }
      .empty-actions:empty {
        display: none;
      }
    `,
  ],
})
export class ArcEmptyStateComponent {
  readonly title = input.required<string>();
  readonly description = input<string | null>(null);
  readonly compact = input<boolean>(false);
}
