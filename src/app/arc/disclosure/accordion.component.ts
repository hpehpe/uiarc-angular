import { Component, input, signal } from '@angular/core';

export interface ArcAccordionItem {
  id: string;
  title: string;
  content: string;
  badge?: string;
}

@Component({
  selector: 'arc-accordion',
  standalone: true,
  template: `
    <div class="acc-root">
      @for (item of items(); track item.id) {
        <div class="acc-item" [class.open]="isOpen(item.id)">
          <button
            type="button"
            class="acc-trigger"
            [attr.aria-expanded]="isOpen(item.id)"
            (click)="toggle(item.id)"
          >
            <span class="acc-title">
              <span>{{ item.title }}</span>
              @if (item.badge) {
                <span class="v2-badge">{{ item.badge }}</span>
              }
            </span>
            <svg class="chev" [class.rot]="isOpen(item.id)" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div class="acc-grid" [class.open]="isOpen(item.id)">
            <div class="acc-inner">
              <p class="acc-body">{{ item.content }}</p>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .acc-root {
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        overflow: hidden;
      }
      .acc-item + .acc-item {
        border-top: 1px solid var(--border);
      }
      .acc-trigger {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-3);
        padding: var(--space-4);
        border: 0;
        background: transparent;
        color: var(--foreground);
        font: inherit;
        font-size: var(--text-sm);
        font-weight: 500;
        text-align: left;
        cursor: pointer;
      }
      .acc-trigger:hover {
        background: var(--surface-muted);
      }
      .acc-title {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
      }
      .chev {
        color: var(--text-muted);
        flex: none;
        transition: transform var(--duration-spring) var(--ease-spring);
      }
      .chev.rot {
        transform: rotate(180deg);
      }
      .acc-grid {
        display: grid;
        grid-template-rows: 0fr;
        transition: grid-template-rows var(--duration-spring) var(--ease-spring);
      }
      .acc-grid.open {
        grid-template-rows: 1fr;
      }
      .acc-inner {
        overflow: hidden;
      }
      .acc-body {
        margin: 0;
        padding: 0 var(--space-4) var(--space-4);
        font-size: var(--text-sm);
        color: var(--text-secondary);
        line-height: var(--leading-body);
      }
    `,
  ],
})
export class ArcAccordionComponent {
  readonly items = input.required<ReadonlyArray<ArcAccordionItem>>();
  readonly multiple = input<boolean>(false);

  readonly openIds = signal<string[]>([]);

  isOpen(id: string): boolean {
    return this.openIds().includes(id);
  }

  toggle(id: string): void {
    this.openIds.update((list) => {
      if (list.includes(id)) return list.filter((x) => x !== id);
      return this.multiple() ? [...list, id] : [id];
    });
  }
}
