import { Component, computed, input, model } from '@angular/core';

@Component({
  selector: 'arc-pagination',
  standalone: true,
  template: `
    <nav class="pg-nav" aria-label="Pagination">
      <button
        type="button"
        class="pg-btn"
        [disabled]="page() <= 1"
        (click)="go(page() - 1)"
      >
        ← Prev
      </button>

      @for (p of pages(); track $index) {
        @if (p === -1) {
          <span class="ellipsis">…</span>
        } @else {
          <button
            type="button"
            class="pg-btn num"
            [class.active]="page() === p"
            [attr.aria-current]="page() === p ? 'page' : null"
            (click)="go(p)"
          >
            {{ p }}
          </button>
        }
      }

      <button
        type="button"
        class="pg-btn"
        [disabled]="page() >= totalPages()"
        (click)="go(page() + 1)"
      >
        Next →
      </button>
    </nav>
  `,
  styles: [
    `
      .pg-nav {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .pg-btn {
        min-height: var(--control-height-sm);
        padding: 0 10px;
        border: 1px solid var(--border);
        border-radius: calc(var(--radius-control) - 2px);
        background: var(--surface);
        color: var(--foreground);
        font: inherit;
        font-size: var(--text-xs);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
      }
      .pg-btn:hover:not(:disabled) {
        background: var(--surface-muted);
      }
      .pg-btn.active {
        background: var(--accent);
        border-color: var(--accent);
        color: var(--accent-foreground);
      }
      .pg-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .ellipsis {
        padding: 0 4px;
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcPaginationComponent {
  readonly totalPages = input<number>(1);
  readonly page = model<number>(1);

  readonly pages = computed<number[]>(() => {
    const total = Math.max(1, this.totalPages());
    const cur = this.page();
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const out: number[] = [1];
    if (cur > 3) out.push(-1);
    for (let p = Math.max(2, cur - 1); p <= Math.min(total - 1, cur + 1); p++) {
      out.push(p);
    }
    if (cur < total - 2) out.push(-1);
    out.push(total);
    return out;
  });

  go(p: number): void {
    const clamped = Math.max(1, Math.min(this.totalPages(), p));
    this.page.set(clamped);
  }
}
