import { Component, input, model } from '@angular/core';

export interface ArcTabItem {
  id: string;
  label: string;
  badge?: string | number;
  disabled?: boolean;
}

@Component({
  selector: 'arc-tabs',
  standalone: true,
  template: `
    <div class="tabs-root">
      <div class="list-shell">
        <div class="list" role="tablist">
          @for (tab of tabs(); track tab.id; let i = $index) {
            <button
              type="button"
              role="tab"
              class="trigger"
              [attr.aria-selected]="activeId() === tab.id"
              [attr.data-state]="activeId() === tab.id ? 'active' : 'inactive'"
              [disabled]="tab.disabled"
              (click)="select(tab)"
              (keydown)="onKeydown($event, i)"
            >
              <span>{{ tab.label }}</span>
              @if (tab.badge !== undefined) {
                <span class="tab-badge">{{ tab.badge }}</span>
              }
            </button>
          }
        </div>
      </div>
      <div class="content" role="tabpanel">
        <ng-content />
      </div>
    </div>
  `,
  styles: [
    `
      .list-shell {
        display: inline-flex;
        max-width: 100%;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface-muted);
        overflow-x: auto;
      }
      .list {
        display: inline-flex;
        align-items: center;
        padding: 2px;
      }
      .trigger {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: calc(var(--control-height-md) - 6px);
        padding: 0 var(--space-3);
        border: 1px solid transparent;
        border-radius: calc(var(--radius-control) - 2px);
        background: transparent;
        color: var(--text-secondary);
        font: inherit;
        font-size: var(--text-sm);
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        transition: color var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard),
          border-color var(--duration-fast) var(--ease-standard);
      }
      .trigger:hover:not(:disabled) {
        color: var(--foreground);
      }
      .trigger[data-state='active'] {
        background: var(--surface);
        border-color: var(--border);
        color: var(--link-accent);
      }
      .trigger:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .tab-badge {
        font-size: 11px;
        padding: 1px 6px;
        border-radius: var(--radius-pill);
        background: var(--surface-muted);
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
      }
      .content {
        margin-top: var(--space-3);
      }
    `,
  ],
})
export class ArcTabsComponent {
  readonly tabs = input.required<ReadonlyArray<ArcTabItem>>();
  readonly activeId = model<string>('');

  select(tab: ArcTabItem): void {
    if (!tab.disabled) this.activeId.set(tab.id);
  }

  onKeydown(event: KeyboardEvent, index: number): void {
    const list = this.tabs();
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = list[(index + 1) % list.length];
      if (next && !next.disabled) this.activeId.set(next.id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = list[(index - 1 + list.length) % list.length];
      if (prev && !prev.disabled) this.activeId.set(prev.id);
    }
  }
}
