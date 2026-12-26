import { Component, computed, input, model, output } from '@angular/core';

export interface ArcFilterFacet {
  id: string;
  label: string;
  count?: number;
}

@Component({
  selector: 'arc-filter-toolbar',
  standalone: true,
  template: `
    <div class="toolbar">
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
          (input)="onQuery($event)"
        />
      </div>

      <div class="chips" role="group" aria-label="Filter options">
        @for (facet of facets(); track facet.id) {
          <button
            type="button"
            class="chip"
            [class.active]="isSelected(facet.id)"
            [attr.aria-pressed]="isSelected(facet.id)"
            (click)="toggleFacet(facet.id)"
          >
            <span>{{ facet.label }}</span>
            @if (facet.count !== undefined) {
              <span class="chip-count">{{ facet.count }}</span>
            }
          </button>
        }
      </div>

      @if (hasActiveFilters()) {
        <button type="button" class="reset-btn" (click)="resetAll()">
          Clear ({{ activeCount() }})
        </button>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
      }
      .search-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex: 1;
        min-width: 180px;
      }
      .search-icon {
        position: absolute;
        left: 10px;
        color: var(--text-muted);
        pointer-events: none;
      }
      .search-input {
        width: 100%;
        height: var(--control-height-sm);
        padding: 0 10px 0 30px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface-muted);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
      }
      .search-input:focus {
        border-color: var(--accent);
        background: var(--surface);
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: var(--control-height-sm);
        padding: 0 11px;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        color: var(--text-secondary);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
        transition: all var(--duration-fast) var(--ease-standard);
      }
      .chip:hover {
        border-color: var(--border-strong);
        color: var(--foreground);
      }
      .chip.active {
        border-color: var(--accent);
        background: var(--accent-subtle);
        color: var(--accent-strong);
      }
      .chip-count {
        font-variant-numeric: tabular-nums;
        opacity: 0.72;
      }
      .reset-btn {
        padding: 5px 9px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--text-muted);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
      .reset-btn:hover {
        background: var(--surface-muted);
        color: var(--foreground);
      }
    `,
  ],
})
export class ArcFilterToolbarComponent {
  readonly facets = input<ReadonlyArray<ArcFilterFacet>>([]);
  readonly searchPlaceholder = input<string>('Filter...');

  readonly query = model<string>('');
  readonly selectedIds = model<string[]>([]);
  readonly cleared = output<void>();

  readonly activeCount = computed(
    () => this.selectedIds().length + (this.query().trim() ? 1 : 0),
  );

  readonly hasActiveFilters = computed(() => this.activeCount() > 0);

  onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  isSelected(id: string): boolean {
    return this.selectedIds().includes(id);
  }

  toggleFacet(id: string): void {
    this.selectedIds.update((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );
  }

  resetAll(): void {
    this.query.set('');
    this.selectedIds.set([]);
    this.cleared.emit();
  }
}
