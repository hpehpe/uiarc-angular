import { Component, computed, input, output, signal } from '@angular/core';

export interface ArcTreeTableColumn {
  key: string;
  label: string;
  numeric?: boolean;
}

export interface ArcTreeTableNode {
  id: string;
  label: string;
  values: Record<string, string | number>;
  children?: ReadonlyArray<ArcTreeTableNode>;
}

interface FlatTableNode {
  node: ArcTreeTableNode;
  depth: number;
  hasChildren: boolean;
  expanded: boolean;
}

@Component({
  selector: 'arc-tree-table',
  standalone: true,
  template: `
    <div class="shell">
      @if (title()) {
        <header class="head">
          <h3 class="title">{{ title() }}</h3>
          <div class="head-actions">
            <button type="button" class="link-btn" (click)="expandAll()">Expand all</button>
            <button type="button" class="link-btn" (click)="collapseAll()">Collapse all</button>
          </div>
        </header>
      }
      <div class="scroll">
        <table class="tt">
          <thead>
            <tr>
              <th>{{ primaryColumnLabel() }}</th>
              @for (col of columns(); track col.key) {
                <th [class.numeric]="col.numeric">{{ col.label }}</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of flatRows(); track row.node.id) {
              <tr
                [class.parent-row]="row.hasChildren"
                (click)="rowClick.emit(row.node)"
              >
                <td>
                  <div class="primary-cell" [style.padding-left.px]="row.depth * 20">
                    @if (row.hasChildren) {
                      <button
                        type="button"
                        class="exp-btn"
                        [attr.aria-expanded]="row.expanded"
                        [attr.aria-label]="(row.expanded ? 'Collapse ' : 'Expand ') + row.node.label"
                        (click)="toggle($event, row.node.id)"
                      >
                        <svg [class.rot]="row.expanded" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M4.25 2.75L7.75 6L4.25 9.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                      </button>
                    } @else {
                      <span class="leaf-pad" aria-hidden="true"></span>
                    }
                    <span>{{ row.node.label }}</span>
                  </div>
                </td>
                @for (col of columns(); track col.key) {
                  <td [class.numeric]="col.numeric">{{ row.node.values[col.key] ?? '—' }}</td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .shell {
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        overflow: hidden;
        font-family: var(--font-body);
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px var(--space-4);
        border-bottom: 1px solid var(--border-subtle);
      }
      .title {
        margin: 0;
        font-size: var(--text-base);
        font-weight: 500;
        color: var(--foreground);
      }
      .head-actions {
        display: flex;
        gap: 6px;
      }
      .link-btn {
        padding: 4px 8px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--text-secondary);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
      .link-btn:hover {
        background: var(--surface-muted);
        color: var(--foreground);
      }
      .scroll {
        overflow-x: auto;
      }
      .tt {
        width: 100%;
        border-collapse: collapse;
        font-size: var(--text-sm);
      }
      thead th {
        padding: 10px var(--space-4);
        text-align: left;
        background: var(--surface-muted);
        border-bottom: 1px solid var(--border);
        font-size: var(--text-xs);
        font-weight: 500;
        color: var(--text-secondary);
      }
      tbody tr {
        border-bottom: 1px solid var(--border-subtle);
        cursor: pointer;
      }
      tbody tr:last-child {
        border-bottom: 0;
      }
      tbody tr:hover {
        background: var(--surface-muted);
      }
      tbody tr.parent-row td {
        font-weight: 500;
      }
      tbody td {
        padding: 10px var(--space-4);
        color: var(--foreground);
      }
      .numeric {
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .primary-cell {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .exp-btn {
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
      .exp-btn:hover {
        background: var(--border-subtle);
        color: var(--foreground);
      }
      .exp-btn svg {
        transition: transform var(--duration-fast) var(--ease-standard);
      }
      .exp-btn svg.rot {
        transform: rotate(90deg);
      }
      .leaf-pad {
        width: 20px;
        flex: none;
      }
    `,
  ],
})
export class ArcTreeTableComponent {
  readonly title = input<string | null>(null);
  readonly primaryColumnLabel = input<string>('Category');
  readonly columns = input.required<ReadonlyArray<ArcTreeTableColumn>>();
  readonly nodes = input.required<ReadonlyArray<ArcTreeTableNode>>();
  readonly defaultExpandedIds = input<ReadonlyArray<string>>([]);

  readonly rowClick = output<ArcTreeTableNode>();

  private readonly state = signal<Record<string, boolean>>({});

  readonly flatRows = computed<FlatTableNode[]>(() => {
    const defaults = new Set(this.defaultExpandedIds());
    const overrides = this.state();
    const out: FlatTableNode[] = [];

    const walk = (list: ReadonlyArray<ArcTreeTableNode>, depth: number) => {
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
    const cur = this.state()[id] ?? this.defaultExpandedIds().includes(id);
    this.state.update((s) => ({ ...s, [id]: !cur }));
  }

  expandAll(): void {
    const next: Record<string, boolean> = {};
    const walk = (list: ReadonlyArray<ArcTreeTableNode>) => {
      for (const n of list) {
        if (n.children?.length) {
          next[n.id] = true;
          walk(n.children);
        }
      }
    };
    walk(this.nodes());
    this.state.set(next);
  }

  collapseAll(): void {
    const next: Record<string, boolean> = {};
    const walk = (list: ReadonlyArray<ArcTreeTableNode>) => {
      for (const n of list) {
        if (n.children?.length) {
          next[n.id] = false;
          walk(n.children);
        }
      }
    };
    walk(this.nodes());
    this.state.set(next);
  }
}
