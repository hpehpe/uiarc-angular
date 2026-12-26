import { Component, computed, input, model, output, signal } from '@angular/core';

export interface ArcTreeNode {
  id: string;
  label: string;
  meta?: string;
  children?: ReadonlyArray<ArcTreeNode>;
}

interface FlatTreeRow {
  node: ArcTreeNode;
  depth: number;
  hasChildren: boolean;
  expanded: boolean;
}

@Component({
  selector: 'arc-tree-view',
  standalone: true,
  template: `
    <div class="tree" role="tree" [attr.aria-label]="ariaLabel()">
      @for (row of visibleRows(); track row.node.id) {
        <div
          class="row"
          role="treeitem"
          [class.selected]="selectedId() === row.node.id"
          [attr.aria-expanded]="row.hasChildren ? row.expanded : null"
          [attr.aria-selected]="selectedId() === row.node.id"
          [style.padding-left.px]="10 + row.depth * 20"
          (click)="select(row)"
        >
          @if (row.hasChildren) {
            <button
              type="button"
              class="toggle"
              [attr.aria-label]="(row.expanded ? 'Collapse ' : 'Expand ') + row.node.label"
              (click)="toggle($event, row.node.id)"
            >
              <svg [class.rot]="row.expanded" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M4.25 2.75L7.75 6L4.25 9.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          } @else {
            <span class="spacer" aria-hidden="true"></span>
          }

          <span class="label">{{ row.node.label }}</span>
          @if (row.node.meta) {
            <span class="meta">{{ row.node.meta }}</span>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .tree {
        padding: 6px;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        font-family: var(--font-body);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 7px 10px;
        border-radius: 9px;
        color: var(--foreground);
        font-size: var(--text-sm);
        cursor: pointer;
        user-select: none;
        transition: background-color var(--duration-instant) var(--ease-standard);
      }
      .row:hover {
        background: var(--surface-muted);
      }
      .row.selected {
        background: var(--accent-subtle);
        color: var(--accent-strong);
        font-weight: 500;
      }
      .toggle {
        display: inline-grid;
        place-items: center;
        width: 20px;
        height: 20px;
        padding: 0;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
      }
      .toggle:hover {
        background: var(--border-subtle);
        color: var(--foreground);
      }
      .toggle svg {
        transition: transform var(--duration-fast) var(--ease-standard);
      }
      .toggle svg.rot {
        transform: rotate(90deg);
      }
      .spacer {
        width: 20px;
        flex: none;
      }
      .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .meta {
        font-size: var(--text-xs);
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
      }
    `,
  ],
})
export class ArcTreeViewComponent {
  readonly nodes = input.required<ReadonlyArray<ArcTreeNode>>();
  readonly defaultExpandedIds = input<ReadonlyArray<string>>([]);
  readonly ariaLabel = input<string>('Hierarchy tree');

  readonly selectedId = model<string | null>(null);
  readonly nodeSelected = output<ArcTreeNode>();

  private readonly toggled = signal<Record<string, boolean>>({});

  readonly visibleRows = computed<FlatTreeRow[]>(() => {
    const defaults = new Set(this.defaultExpandedIds());
    const overrides = this.toggled();
    const out: FlatTreeRow[] = [];

    const walk = (list: ReadonlyArray<ArcTreeNode>, depth: number) => {
      for (const node of list) {
        const hasChildren = Boolean(node.children && node.children.length > 0);
        const expanded = overrides[node.id] ?? defaults.has(node.id);
        out.push({ node, depth, hasChildren, expanded });
        if (hasChildren && expanded && node.children) {
          walk(node.children, depth + 1);
        }
      }
    };
    walk(this.nodes(), 0);
    return out;
  });

  toggle(event: MouseEvent, id: string): void {
    event.stopPropagation();
    const cur = this.toggled()[id] ?? this.defaultExpandedIds().includes(id);
    this.toggled.update((m) => ({ ...m, [id]: !cur }));
  }

  select(row: FlatTreeRow): void {
    this.selectedId.set(row.node.id);
    this.nodeSelected.emit(row.node);
  }
}
