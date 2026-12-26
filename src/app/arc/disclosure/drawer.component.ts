import { Component, HostListener, input, model } from '@angular/core';

@Component({
  selector: 'arc-drawer',
  standalone: true,
  template: `
    @if (open()) {
      <div class="overlay" (click)="close()" aria-hidden="true"></div>
      <aside
        class="drawer"
        [class.left]="side() === 'left'"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title()"
      >
        <div class="head">
          <div>
            <h3>{{ title() }}</h3>
            @if (description()) {
              <p class="desc">{{ description() }}</p>
            }
          </div>
          <button type="button" class="close-btn" aria-label="Close drawer" (click)="close()">✕</button>
        </div>
        <div class="body">
          <ng-content />
        </div>
      </aside>
    }
  `,
  styles: [
    `
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 50;
        background: var(--scrim);
      }
      .drawer {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        z-index: 51;
        width: min(100vw, 420px);
        background: var(--surface-raised);
        border-left: 1px solid var(--border);
        box-shadow: var(--shadow-floating);
        display: flex;
        flex-direction: column;
        animation: arc-slide-right var(--duration-spring) var(--ease-spring) both;
      }
      .drawer.left {
        right: auto;
        left: 0;
        border-left: 0;
        border-right: 1px solid var(--border);
        animation: arc-slide-left var(--duration-spring) var(--ease-spring) both;
      }
      .head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: var(--space-3);
        padding: var(--space-5);
        border-bottom: 1px solid var(--border);
      }
      h3 {
        margin: 0;
        font-size: var(--text-lg);
        font-weight: 500;
      }
      .desc {
        margin: 4px 0 0;
        font-size: var(--text-xs);
        color: var(--text-secondary);
      }
      .close-btn {
        width: 30px;
        height: 30px;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        color: var(--text-secondary);
        cursor: pointer;
      }
      .body {
        padding: var(--space-5);
        overflow: auto;
        flex: 1;
      }
      @keyframes arc-slide-right {
        from {
          transform: translateX(100%);
        }
      }
      @keyframes arc-slide-left {
        from {
          transform: translateX(-100%);
        }
      }
    `,
  ],
})
export class ArcDrawerComponent {
  readonly open = model<boolean>(false);
  readonly title = input<string>('Details');
  readonly description = input<string>('');
  readonly side = input<'left' | 'right'>('right');

  close(): void {
    this.open.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.close();
  }
}
