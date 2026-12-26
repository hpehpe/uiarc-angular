import { Component, input, output } from '@angular/core';

export interface ArcBreadcrumbItem {
  label: string;
  id?: string;
}

@Component({
  selector: 'arc-breadcrumb',
  standalone: true,
  template: `
    <nav aria-label="Breadcrumb" class="bc-nav">
      <ol class="bc-list">
        @for (item of items(); track item.label; let last = $last) {
          <li class="bc-item">
            @if (!last) {
              <button type="button" class="bc-link" (click)="selected.emit(item)">
                {{ item.label }}
              </button>
              <span class="sep" aria-hidden="true">/</span>
            } @else {
              <span class="bc-current" aria-current="page">{{ item.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: [
    `
      .bc-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        list-style: none;
        margin: 0;
        padding: 0;
        font-size: var(--text-xs);
      }
      .bc-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .bc-link {
        border: 0;
        background: transparent;
        padding: 0;
        color: var(--text-secondary);
        font: inherit;
        cursor: pointer;
      }
      .bc-link:hover {
        color: var(--foreground);
        text-decoration: underline;
      }
      .sep {
        color: var(--text-muted);
      }
      .bc-current {
        color: var(--foreground);
        font-weight: 500;
      }
    `,
  ],
})
export class ArcBreadcrumbComponent {
  readonly items = input.required<ReadonlyArray<ArcBreadcrumbItem>>();
  readonly selected = output<ArcBreadcrumbItem>();
}
