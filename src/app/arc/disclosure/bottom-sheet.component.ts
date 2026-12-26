import { Component, HostListener, input, model } from '@angular/core';

@Component({
  selector: 'arc-bottom-sheet',
  standalone: true,
  template: `
    @if (open()) {
      <div class="backdrop" (click)="closeOnBackdrop() && open.set(false)">
        <section
          class="sheet"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="title()"
          (click)="$event.stopPropagation()"
        >
          <div class="handle-wrap" aria-hidden="true">
            <span class="handle"></span>
          </div>
          <header class="sheet-head">
            <div>
              <h3 class="sheet-title">{{ title() }}</h3>
              @if (description()) {
                <p class="sheet-desc">{{ description() }}</p>
              }
            </div>
            <button type="button" class="close-btn" aria-label="Close sheet" (click)="open.set(false)">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </button>
          </header>
          <div class="sheet-body">
            <ng-content />
          </div>
          <div class="sheet-footer">
            <ng-content select="[arcSheetFooter]" />
          </div>
        </section>
      </div>
    }
  `,
  styles: [
    `
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 60;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        background: var(--scrim);
        backdrop-filter: blur(3px);
      }
      .sheet {
        width: 100%;
        max-width: 580px;
        max-height: 82vh;
        display: flex;
        flex-direction: column;
        border: 1px solid var(--border);
        border-bottom: 0;
        border-radius: var(--radius-surface) var(--radius-surface) 0 0;
        background: var(--surface);
        box-shadow: var(--shadow-floating);
        overflow: hidden;
        animation: arc-sheet-up var(--duration-spring) var(--ease-spring);
      }
      @keyframes arc-sheet-up {
        from { transform: translateY(28px); opacity: 0.4; }
        to { transform: translateY(0); opacity: 1; }
      }
      .handle-wrap {
        display: flex;
        justify-content: center;
        padding: 10px 0 4px;
      }
      .handle {
        width: 38px;
        height: 4px;
        border-radius: 99px;
        background: var(--border-strong);
      }
      .sheet-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        padding: 8px var(--space-5) var(--space-3);
        border-bottom: 1px solid var(--border-subtle);
      }
      .sheet-title {
        margin: 0;
        font-size: var(--text-lg);
        font-weight: 600;
        color: var(--foreground);
      }
      .sheet-desc {
        margin: 3px 0 0;
        font-size: var(--text-sm);
        color: var(--text-secondary);
      }
      .close-btn {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border: 0;
        border-radius: 9px;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
      }
      .close-btn:hover {
        background: var(--surface-muted);
        color: var(--foreground);
      }
      .sheet-body {
        padding: var(--space-5);
        overflow-y: auto;
      }
      .sheet-footer:empty {
        display: none;
      }
      .sheet-footer {
        padding: var(--space-3) var(--space-5) var(--space-5);
        border-top: 1px solid var(--border-subtle);
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
      @media (prefers-reduced-motion: reduce) {
        .sheet { animation: none; }
      }
    `,
  ],
})
export class ArcBottomSheetComponent {
  readonly open = model<boolean>(false);
  readonly title = input<string>('Details');
  readonly description = input<string>('');
  readonly closeOnBackdrop = input<boolean>(true);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.open.set(false);
  }
}
