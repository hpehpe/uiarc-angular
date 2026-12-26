import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  computed,
  forwardRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import type { ArcSelectOption } from './select.component';

@Component({
  selector: 'arc-multi-select',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcMultiSelectComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <label class="label">{{ label() }}</label>
      }
      <div
        class="box"
        [class.open]="open()"
        [class.disabled]="isDisabled()"
        (click)="toggleOpen()"
      >
        <div class="pills">
          @if (selectedOptions().length === 0) {
            <span class="placeholder">{{ placeholder() }}</span>
          } @else {
            @for (opt of selectedOptions(); track opt.value) {
              <span class="pill">
                <span>{{ opt.label }}</span>
                @if (!isDisabled()) {
                  <button
                    type="button"
                    class="pill-x"
                    [attr.aria-label]="'Remove ' + opt.label"
                    (click)="remove($event, opt.value)"
                  >
                    ×
                  </button>
                }
              </span>
            }
          }
        </div>
        <svg class="chev" [class.rot]="open()" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>

      @if (open()) {
        <div class="panel" role="listbox" aria-multiselectable="true">
          <input
            type="search"
            class="filter-input"
            placeholder="Search options..."
            [value]="search()"
            (click)="$event.stopPropagation()"
            (input)="onSearch($event)"
          />
          <div class="list">
            @for (opt of filtered(); track opt.value) {
              <button
                type="button"
                role="option"
                class="opt-row"
                [class.selected]="isSelected(opt.value)"
                [attr.aria-selected]="isSelected(opt.value)"
                [disabled]="opt.disabled"
                (click)="toggleOption($event, opt.value)"
              >
                <span class="check-box" [class.checked]="isSelected(opt.value)" aria-hidden="true">
                  @if (isSelected(opt.value)) {
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5.2L4.2 7.4L8.2 2.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  }
                </span>
                <span>{{ opt.label }}</span>
              </button>
            } @empty {
              <div class="empty">No matching options</div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        position: relative;
      }
      .field {
        position: relative;
        display: grid;
      }
      .label {
        margin-bottom: 6px;
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--foreground);
      }
      .box {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        min-height: var(--control-height-md);
        padding: 4px 10px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        cursor: pointer;
        transition: border-color var(--duration-fast) var(--ease-standard);
      }
      .box.open {
        border-color: var(--accent);
      }
      .box.disabled {
        opacity: 0.55;
        cursor: not-allowed;
        background: var(--surface-muted);
      }
      .pills {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px;
        flex: 1;
      }
      .placeholder {
        font-size: var(--text-sm);
        color: var(--text-muted);
      }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border-radius: var(--radius-pill);
        border: 1px solid var(--border);
        background: var(--surface-muted);
        color: var(--foreground);
        font-size: var(--text-xs);
        font-weight: 500;
      }
      .pill-x {
        border: 0;
        padding: 0 2px;
        background: transparent;
        color: var(--text-muted);
        font-size: 13px;
        line-height: 1;
        cursor: pointer;
      }
      .pill-x:hover {
        color: var(--foreground);
      }
      .chev {
        flex: none;
        color: var(--text-muted);
        transition: transform var(--duration-fast) var(--ease-standard);
      }
      .chev.rot {
        transform: rotate(180deg);
      }
      .panel {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        right: 0;
        z-index: 40;
        padding: 6px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
      }
      .filter-input {
        width: 100%;
        height: 30px;
        margin-bottom: 6px;
        padding: 0 10px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--surface-muted);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-xs);
      }
      .list {
        max-height: 200px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .opt-row {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        padding: 7px 8px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        text-align: left;
        cursor: pointer;
      }
      .opt-row:hover:not(:disabled) {
        background: var(--surface-muted);
      }
      .check-box {
        display: grid;
        place-items: center;
        width: 16px;
        height: 16px;
        border-radius: 5px;
        border: 1.5px solid var(--border-strong);
        background: var(--surface);
        color: var(--control-glyph);
        flex: none;
      }
      .check-box.checked {
        border-color: var(--control-on);
        background: var(--control-on);
      }
      .empty {
        padding: 12px;
        text-align: center;
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcMultiSelectComponent implements ControlValueAccessor {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  readonly label = input<string>('');
  readonly placeholder = input<string>('Select items...');
  readonly options = input.required<ReadonlyArray<ArcSelectOption>>();
  readonly disabled = input<boolean>(false);

  readonly values = model<string[]>([]);
  readonly open = signal(false);
  readonly search = signal('');
  private readonly cvaDisabled = signal(false);

  private onChangeFn: (v: string[]) => void = () => {};
  private onTouchedFn: () => void = () => {};

  readonly selectedOptions = computed(() => {
    const set = new Set(this.values());
    return this.options().filter((o) => set.has(o.value));
  });

  readonly filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    if (!q) return this.options();
    return this.options().filter((o) => o.label.toLowerCase().includes(q));
  });

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  toggleOpen(): void {
    if (this.isDisabled()) return;
    this.open.update((v) => !v);
  }

  isSelected(val: string): boolean {
    return this.values().includes(val);
  }

  toggleOption(event: MouseEvent, val: string): void {
    event.stopPropagation();
    const next = this.isSelected(val)
      ? this.values().filter((v) => v !== val)
      : [...this.values(), val];
    this.values.set(next);
    this.onChangeFn(next);
    this.onTouchedFn();
  }

  remove(event: MouseEvent, val: string): void {
    event.stopPropagation();
    const next = this.values().filter((v) => v !== val);
    this.values.set(next);
    this.onChangeFn(next);
    this.onTouchedFn();
  }

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(event: MouseEvent): void {
    if (!this.open() || !isPlatformBrowser(this.platformId)) return;
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.open.set(false);
  }

  writeValue(v: string[] | null): void {
    this.values.set(Array.isArray(v) ? v : []);
  }
  registerOnChange(fn: (v: string[]) => void): void {
    this.onChangeFn = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }
  setDisabledState(d: boolean): void {
    this.cvaDisabled.set(d);
  }
}
