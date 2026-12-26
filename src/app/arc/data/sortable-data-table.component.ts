import { Component, computed, input, output, signal } from '@angular/core';

export type ArcSortDirection = 'asc' | 'desc';

export interface ArcTableColumn<T extends Record<string, unknown> = Record<string, unknown>> {
  key: keyof T & string;
  label: string;
  sortable?: boolean;
  align?: 'left' | 'right' | 'center';
  numeric?: boolean;
  formatter?: (value: unknown, row: T) => string;
}

@Component({
  selector: 'arc-sortable-data-table',
  standalone: true,
  template: `
    <div class="table-shell">
      @if (searchable() || title()) {
        <div class="table-toolbar">
          <div class="toolbar-left">
            @if (title()) {
              <h3 class="table-title">{{ title() }}</h3>
            }
            <span class="row-count">{{ filteredRows().length }} {{ filteredRows().length === 1 ? 'row' : 'rows' }}</span>
          </div>
          @if (searchable()) {
            <div class="search-wrap">
              <svg class="search-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <circle cx="6.25" cy="6.25" r="4.25" stroke="currentColor" stroke-width="1.4" />
                <path d="M9.6 9.6L12.5 12.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
              </svg>
              <input
                type="search"
                class="search-input"
                [value]="query()"
                [placeholder]="searchPlaceholder()"
                [attr.aria-label]="searchPlaceholder()"
                (input)="onSearch($event)"
              />
            </div>
          }
        </div>
      }

      <div class="table-scroll">
        <table class="arc-table">
          <thead>
            <tr>
              @for (col of columns(); track col.key) {
                <th
                  [class.align-right]="col.align === 'right' || col.numeric"
                  [class.align-center]="col.align === 'center'"
                  [attr.aria-sort]="ariaSortFor(col.key)"
                >
                  @if (col.sortable !== false) {
                    <button type="button" class="sort-btn" (click)="toggleSort(col.key)">
                      <span>{{ col.label }}</span>
                      <span class="sort-caret" [class.active]="sortKey() === col.key" aria-hidden="true">
                        @if (sortKey() === col.key && sortDir() === 'desc') {
                          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                            <path d="M2.5 4L5.5 7L8.5 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                          </svg>
                        } @else {
                          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                            <path d="M2.5 7L5.5 4L8.5 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                          </svg>
                        }
                      </span>
                    </button>
                  } @else {
                    <span class="th-plain">{{ col.label }}</span>
                  }
                </th>
              }
            </tr>
          </thead>
          <tbody>
            @if (sortedRows().length === 0) {
              <tr>
                <td class="empty-cell" [attr.colspan]="columns().length">{{ emptyText() }}</td>
              </tr>
            } @else {
              @for (row of sortedRows(); track $index) {
                <tr
                  [class.clickable]="clickableRows()"
                  (click)="clickableRows() && rowClick.emit(row)"
                >
                  @for (col of columns(); track col.key) {
                    <td
                      [class.align-right]="col.align === 'right' || col.numeric"
                      [class.align-center]="col.align === 'center'"
                      [class.numeric]="col.numeric"
                    >
                      {{ formatCell(col, row) }}
                    </td>
                  }
                </tr>
              }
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
      .table-shell {
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        overflow: hidden;
      }
      .table-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-3);
        padding: var(--space-3) var(--space-4);
        border-bottom: 1px solid var(--border-subtle);
      }
      .toolbar-left {
        display: flex;
        align-items: baseline;
        gap: var(--space-2);
      }
      .table-title {
        margin: 0;
        font-family: var(--font-body);
        font-size: var(--text-base);
        font-weight: 500;
        color: var(--foreground);
      }
      .row-count {
        font-family: var(--font-body);
        font-size: var(--text-xs);
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
      }
      .search-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
      }
      .search-icon {
        position: absolute;
        left: 10px;
        color: var(--text-muted);
        pointer-events: none;
      }
      .search-input {
        height: var(--control-height-sm);
        min-width: 210px;
        padding: 0 12px 0 30px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface-muted);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        transition: border-color var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard);
      }
      .search-input::placeholder {
        color: var(--text-muted);
      }
      .search-input:focus {
        border-color: var(--accent);
        background: var(--surface);
      }
      .table-scroll {
        width: 100%;
        overflow-x: auto;
      }
      .arc-table {
        width: 100%;
        border-collapse: collapse;
        font-family: var(--font-body);
        font-size: var(--text-sm);
      }
      thead th {
        padding: 0;
        text-align: left;
        background: var(--surface-muted);
        border-bottom: 1px solid var(--border);
        white-space: nowrap;
      }
      .sort-btn,
      .th-plain {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 10px var(--space-4);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        letter-spacing: 0.01em;
        color: var(--text-secondary);
      }
      .sort-btn {
        width: 100%;
        border: 0;
        background: transparent;
        cursor: pointer;
        transition: color var(--duration-fast) var(--ease-standard);
      }
      .sort-btn:hover {
        color: var(--foreground);
      }
      th.align-right .sort-btn,
      th.align-right .th-plain {
        justify-content: flex-end;
      }
      th.align-center .sort-btn,
      th.align-center .th-plain {
        justify-content: center;
      }
      .sort-caret {
        display: inline-flex;
        opacity: 0.3;
        transition: opacity var(--duration-fast) var(--ease-standard),
          color var(--duration-fast) var(--ease-standard);
      }
      .sort-caret.active {
        opacity: 1;
        color: var(--accent);
      }
      tbody tr {
        border-bottom: 1px solid var(--border-subtle);
        transition: background-color var(--duration-fast) var(--ease-standard);
      }
      tbody tr:last-child {
        border-bottom: 0;
      }
      tbody tr:hover {
        background: var(--surface-muted);
      }
      tbody tr.clickable {
        cursor: pointer;
      }
      tbody td {
        padding: 11px var(--space-4);
        color: var(--foreground);
      }
      .align-right {
        text-align: right;
      }
      .align-center {
        text-align: center;
      }
      .numeric {
        font-variant-numeric: tabular-nums;
      }
      .empty-cell {
        padding: var(--space-8) var(--space-4);
        text-align: center;
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcSortableDataTableComponent<T extends Record<string, unknown> = Record<string, unknown>> {
  readonly title = input<string | null>(null);
  readonly columns = input.required<ReadonlyArray<ArcTableColumn<T>>>();
  readonly rows = input.required<ReadonlyArray<T>>();
  readonly searchable = input<boolean>(true);
  readonly searchPlaceholder = input<string>('Filter rows...');
  readonly emptyText = input<string>('No matching rows.');
  readonly clickableRows = input<boolean>(true);
  readonly initialSortKey = input<string | null>(null);
  readonly initialSortDir = input<ArcSortDirection>('asc');

  readonly rowClick = output<T>();
  readonly sortChange = output<{ key: string; direction: ArcSortDirection }>();

  readonly query = signal('');
  private readonly userSortKey = signal<string | null>(null);
  private readonly userSortDir = signal<ArcSortDirection | null>(null);

  readonly sortKey = computed(() => this.userSortKey() ?? this.initialSortKey());
  readonly sortDir = computed<ArcSortDirection>(() => this.userSortDir() ?? this.initialSortDir());

  readonly filteredRows = computed(() => {
    const q = this.query().trim().toLowerCase();
    const all = this.rows();
    if (!q) return all;
    const cols = this.columns();
    return all.filter((row) =>
      cols.some((col) => this.formatCell(col, row).toLowerCase().includes(q)),
    );
  });

  readonly sortedRows = computed(() => {
    const key = this.sortKey();
    const list = [...this.filteredRows()];
    if (!key) return list;
    const dir = this.sortDir() === 'asc' ? 1 : -1;

    return list.sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (av === bv) return 0;
      if (av === null || av === undefined) return 1;
      if (bv === null || bv === undefined) return -1;
      if (typeof av === 'number' && typeof bv === 'number') {
        return (av - bv) * dir;
      }
      return String(av).localeCompare(String(bv), undefined, { numeric: true, sensitivity: 'base' }) * dir;
    });
  });

  onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  toggleSort(key: string): void {
    if (this.sortKey() === key) {
      const next: ArcSortDirection = this.sortDir() === 'asc' ? 'desc' : 'asc';
      this.userSortKey.set(key);
      this.userSortDir.set(next);
      this.sortChange.emit({ key, direction: next });
    } else {
      this.userSortKey.set(key);
      this.userSortDir.set('asc');
      this.sortChange.emit({ key, direction: 'asc' });
    }
  }

  ariaSortFor(key: string): 'ascending' | 'descending' | 'none' {
    if (this.sortKey() !== key) return 'none';
    return this.sortDir() === 'asc' ? 'ascending' : 'descending';
  }

  formatCell(col: ArcTableColumn<T>, row: T): string {
    const raw = row[col.key];
    if (col.formatter) return col.formatter(raw, row);
    if (raw === null || raw === undefined) return '—';
    return String(raw);
  }
}
