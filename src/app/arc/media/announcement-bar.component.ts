import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'arc-announcement-bar',
  standalone: true,
  template: `
    @if (!dismissed()) {
      <div class="bar" [attr.data-tone]="tone()" role="region" aria-label="Announcement">
        @if (badge()) {
          <span class="badge">{{ badge() }}</span>
        }
        <span class="msg">{{ message() }}</span>
        @if (ctaLabel()) {
          <button type="button" class="cta" (click)="ctaClicked.emit()">{{ ctaLabel() }} →</button>
        }
        @if (dismissible()) {
          <button type="button" class="close" aria-label="Dismiss announcement" (click)="dismiss()">×</button>
        }
      </div>
    }
  `,
  styles: [
    `
      :host { display: block; }
      .bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding: 9px 14px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface-muted);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-xs);
      }
      .bar[data-tone='accent'] {
        border-color: color-mix(in oklab, var(--accent) 28%, var(--surface));
        background: var(--accent-subtle);
      }
      .badge {
        padding: 2px 7px;
        border-radius: var(--radius-pill);
        background: var(--accent);
        color: var(--accent-foreground);
        font-weight: 600;
        font-size: 11px;
      }
      .msg { font-weight: 500; }
      .cta {
        border: 0;
        padding: 2px 6px;
        background: transparent;
        color: var(--accent-strong);
        font-size: var(--text-xs);
        font-weight: 600;
        cursor: pointer;
      }
      .close {
        margin-left: auto;
        border: 0;
        background: transparent;
        color: var(--text-muted);
        font-size: 15px;
        cursor: pointer;
      }
    `,
  ],
})
export class ArcAnnouncementBarComponent {
  readonly message = input.required<string>();
  readonly badge = input<string | null>(null);
  readonly ctaLabel = input<string | null>(null);
  readonly tone = input<'neutral' | 'accent'>('accent');
  readonly dismissible = input<boolean>(true);

  readonly ctaClicked = output<void>();
  readonly closed = output<void>();
  readonly dismissed = signal(false);

  dismiss(): void {
    this.dismissed.set(true);
    this.closed.emit();
  }
}
