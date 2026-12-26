import { Component, input, output } from '@angular/core';

export type ArcAlertTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'arc-alert',
  standalone: true,
  template: `
    <div class="alert" [attr.data-tone]="tone()" role="status">
      <div class="alert-main">
        @if (title()) {
          <strong class="title">{{ title() }}</strong>
        }
        <div class="msg"><ng-content /></div>
      </div>
      @if (dismissible()) {
        <button type="button" class="close" aria-label="Dismiss" (click)="dismissed.emit()">✕</button>
      }
    </div>
  `,
  styles: [
    `
      .alert {
        --al-ink: var(--text-secondary);
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--space-3);
        padding: var(--space-3) var(--space-4);
        border: 1px solid color-mix(in oklab, var(--al-ink) var(--v2-edge, 18%), var(--surface));
        border-radius: var(--radius-panel);
        background: color-mix(in oklab, var(--al-ink) var(--v2-tint, 7%), var(--surface));
        color: var(--foreground);
        font-size: var(--text-sm);
      }
      .alert[data-tone='info'] {
        --al-ink: var(--info);
      }
      .alert[data-tone='success'] {
        --al-ink: var(--success);
      }
      .alert[data-tone='warning'] {
        --al-ink: var(--warning);
      }
      .alert[data-tone='danger'] {
        --al-ink: var(--danger);
      }
      .title {
        display: block;
        color: var(--al-ink);
        font-weight: 600;
        margin-bottom: 2px;
      }
      .msg {
        color: var(--text-secondary);
      }
      .close {
        border: 0;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
        padding: 2px 4px;
      }
    `,
  ],
})
export class ArcAlertComponent {
  readonly tone = input<ArcAlertTone>('neutral');
  readonly title = input<string>('');
  readonly dismissible = input<boolean>(false);
  readonly dismissed = output<void>();
}
