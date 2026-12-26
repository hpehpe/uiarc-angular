import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  PLATFORM_ID,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';

export interface ArcCommandItem {
  id: string;
  label: string;
  description?: string;
  group?: string;
  keywords?: ReadonlyArray<string>;
  shortcut?: string;
}

interface RankedCommand {
  item: ArcCommandItem;
  score: number;
  order: number;
}

function scoreCommand(item: ArcCommandItem, words: string[]): number | null {
  const label = item.label.toLowerCase();
  const desc = (item.description ?? '').toLowerCase();
  const kws = (item.keywords ?? []).map((k) => k.toLowerCase());
  let total = 0;

  for (const w of words) {
    if (label.startsWith(w)) {
      total += 100;
    } else if (label.includes(` ${w}`) || label.includes(`-${w}`)) {
      total += 80;
    } else if (label.includes(w)) {
      total += 50;
    } else if (kws.some((k) => k.includes(w))) {
      total += 40;
    } else if (desc.includes(w)) {
      total += 25;
    } else {
      return null;
    }
  }
  return total;
}

@Component({
  selector: 'arc-command-palette',
  standalone: true,
  template: `
    @if (open()) {
      <div class="backdrop" (click)="close()">
        <div
          class="palette"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="ariaLabel()"
          (click)="$event.stopPropagation()"
        >
          <div class="search-bar">
            <svg class="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7.2" cy="7.2" r="4.8" stroke="currentColor" stroke-width="1.4" />
              <path d="M10.9 10.9L14 14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
            </svg>
            <input
              type="text"
              class="search-input"
              [value]="query()"
              [placeholder]="placeholder()"
              [attr.aria-label]="placeholder()"
              autofocus
              (input)="onQuery($event)"
              (keydown)="onKeydown($event)"
            />
            <kbd class="esc-key">Esc</kbd>
          </div>

          <div class="results" role="listbox">
            @if (flatItems().length === 0) {
              <div class="empty">{{ emptyText() }}</div>
            } @else {
              @for (grp of grouped(); track grp.group) {
                <div class="group-label">{{ grp.group }}</div>
                @for (entry of grp.entries; track entry.item.id) {
                  <button
                    type="button"
                    role="option"
                    class="cmd-row"
                    [class.active]="activeIndex() === entry.flatIdx"
                    [attr.aria-selected]="activeIndex() === entry.flatIdx"
                    (mouseenter)="activeIndex.set(entry.flatIdx)"
                    (click)="pick(entry.item)"
                  >
                    <div class="cmd-copy">
                      <span class="cmd-label">{{ entry.item.label }}</span>
                      @if (entry.item.description) {
                        <span class="cmd-desc">{{ entry.item.description }}</span>
                      }
                    </div>
                    @if (entry.item.shortcut) {
                      <span class="keys">
                        @for (key of splitShortcut(entry.item.shortcut); track $index) {
                          <kbd class="keycap">{{ key }}</kbd>
                        }
                      </span>
                    }
                  </button>
                }
              }
            }
          </div>
        </div>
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
        align-items: flex-start;
        justify-content: center;
        padding: min(14vh, 110px) 16px 24px;
        background: var(--scrim);
        backdrop-filter: blur(4px);
      }
      .palette {
        width: 100%;
        max-width: 540px;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
        overflow: hidden;
        font-family: var(--font-body);
      }
      .search-bar {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 14px;
        border-bottom: 1px solid var(--border);
      }
      .search-icon {
        flex: none;
        color: var(--text-muted);
      }
      .search-input {
        flex: 1;
        border: 0;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-base);
        outline: none;
      }
      .search-input::placeholder {
        color: var(--text-muted);
      }
      .esc-key,
      .keycap {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 22px;
        height: 20px;
        padding: 0 5px;
        border: 1px solid var(--border-strong);
        border-radius: 6px;
        background: var(--surface-muted);
        color: var(--text-muted);
        font-family: var(--font-body);
        font-size: 11px;
        font-weight: 500;
      }
      .results {
        max-height: 340px;
        overflow-y: auto;
        padding: 6px;
      }
      .group-label {
        padding: 8px 10px 4px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.03em;
        text-transform: uppercase;
        color: var(--text-muted);
      }
      .cmd-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        width: 100%;
        padding: 9px 10px;
        border: 0;
        border-radius: 10px;
        background: transparent;
        color: var(--foreground);
        text-align: left;
        cursor: pointer;
        transition: background-color var(--duration-instant) var(--ease-standard);
      }
      .cmd-row.active {
        background: var(--surface-muted);
      }
      .cmd-copy {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      .cmd-label {
        font-size: var(--text-sm);
        font-weight: 500;
      }
      .cmd-desc {
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
      .keys {
        display: inline-flex;
        gap: 4px;
        flex: none;
      }
      .empty {
        padding: 28px 12px;
        text-align: center;
        font-size: var(--text-sm);
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcCommandPaletteComponent {
  private readonly platformId = inject(PLATFORM_ID);

  readonly items = input.required<ReadonlyArray<ArcCommandItem>>();
  readonly open = model<boolean>(false);
  readonly placeholder = input<string>('Type a command or search...');
  readonly emptyText = input<string>('No matching commands.');
  readonly ariaLabel = input<string>('Command palette');
  readonly bindGlobalShortcut = input<boolean>(true);

  readonly selected = output<ArcCommandItem>();

  readonly query = signal('');
  readonly activeIndex = signal(0);

  private readonly ranked = computed<RankedCommand[]>(() => {
    const words = this.query().trim().toLowerCase().split(/\s+/).filter(Boolean);
    const all = this.items();
    if (!words.length) {
      return all.map((item, order) => ({ item, score: 0, order }));
    }
    const out: RankedCommand[] = [];
    all.forEach((item, order) => {
      const s = scoreCommand(item, words);
      if (s !== null) out.push({ item, score: s, order });
    });
    return out.sort((a, b) => b.score - a.score || a.order - b.order);
  });

  readonly grouped = computed(() => {
    const map = new Map<string, ArcCommandItem[]>();
    for (const r of this.ranked()) {
      const g = r.item.group ?? 'Actions';
      map.set(g, [...(map.get(g) ?? []), r.item]);
    }
    let idx = 0;
    return Array.from(map.entries()).map(([group, list]) => ({
      group,
      entries: list.map((item) => ({ item, flatIdx: idx++ })),
    }));
  });

  readonly flatItems = computed(() =>
    this.grouped().flatMap((g) => g.entries.map((e) => e.item)),
  );

  onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.activeIndex.set(0);
  }

  onKeydown(event: KeyboardEvent): void {
    const list = this.flatItems();
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }
    if (!list.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex.update((i) => (i + 1) % list.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex.update((i) => (i - 1 + list.length) % list.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = list[Math.min(this.activeIndex(), list.length - 1)];
      if (target) this.pick(target);
    }
  }

  pick(item: ArcCommandItem): void {
    this.selected.emit(item);
    this.close();
  }

  close(): void {
    this.open.set(false);
    this.query.set('');
    this.activeIndex.set(0);
  }

  splitShortcut(shortcut: string): string[] {
    return shortcut.split(/\s+|\+(?=.)/).filter(Boolean);
  }

  @HostListener('document:keydown', ['$event'])
  onGlobalKey(event: KeyboardEvent): void {
    if (!this.bindGlobalShortcut() || !isPlatformBrowser(this.platformId)) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.open.update((v) => !v);
    }
  }
}
