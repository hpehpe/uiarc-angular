import { Component, HostListener, input, model } from '@angular/core';

@Component({
  selector: 'arc-dialog',
  standalone: true,
  template: `
    @if (open()) {
      <div class="overlay" (click)="closeOnBackdrop() && close()" aria-hidden="true"></div>
      <div
        class="content"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
        [style.width]="'min(calc(100vw - 2rem), ' + maxWidth() + ')'"
      >
        <div class="header">
          <div>
            <h2 class="title">{{ title() }}</h2>
            @if (description()) {
              <p class="description">{{ description() }}</p>
            }
          </div>
          <button type="button" class="close-btn" aria-label="Close dialog" (click)="close()">✕</button>
        </div>
        <div class="body">
          <ng-content />
        </div>
      </div>
    }
  `,
  styles: [
    `
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 50;
        background: var(--scrim);
        animation: arc-fade-in var(--duration-standard) var(--ease-enter) both;
      }
      .content {
        position: fixed;
        inset: 0;
        z-index: 51;
        height: fit-content;
        max-height: calc(100dvh - var(--space-8));
        margin: auto;
        overflow: auto;
        border: 1px solid var(--border);
        border-radius: var(--radius-surface);
        background: var(--surface-raised);
        color: var(--foreground);
        box-shadow: var(--shadow-floating);
        animation: arc-dialog-in var(--duration-spring) var(--ease-spring) both;
      }
      .header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: var(--space-3);
        padding: var(--space-5) var(--space-4) 0 var(--space-6);
      }
      .title {
        margin: 0;
        font-size: var(--text-lg);
        font-weight: 500;
      }
      .description {
        margin: var(--space-1) 0 0;
        color: var(--text-secondary);
        font-size: var(--text-sm);
      }
      .close-btn {
        width: 30px;
        height: 30px;
        flex: none;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        color: var(--text-secondary);
        cursor: pointer;
        display: grid;
        place-items: center;
      }
      .close-btn:hover {
        background: var(--surface-muted);
        color: var(--foreground);
      }
      .body {
        padding: var(--space-4) var(--space-6) var(--space-6);
        font-size: var(--text-sm);
      }
      @keyframes arc-fade-in {
        from {
          opacity: 0;
        }
      }
      @keyframes arc-dialog-in {
        from {
          opacity: 0;
          transform: translateY(8px) scale(0.96);
        }
      }
    `,
  ],
})
export class ArcDialogComponent {
  readonly open = model<boolean>(false);
  readonly title = input<string>('Dialog');
  readonly description = input<string>('');
  readonly maxWidth = input<string>('440px');
  readonly closeOnBackdrop = input<boolean>(true);

  close(): void {
    this.open.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.close();
  }
}
