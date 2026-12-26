import { Component, ElementRef, HostListener, computed, forwardRef, inject, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import type { ArcSelectOption } from './select.component';

@Component({
  selector: 'arc-combobox',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcComboboxComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <span class="label">{{ label() }}</span>
      }
      <div class="cb-root">
        <input
          type="text"
          class="input"
          role="combobox"
          [attr.aria-expanded]="open()"
          [attr.placeholder]="selectedLabel() || placeholder()"
          [disabled]="isDisabled()"
          [value]="open() ? query() : selectedLabel()"
          (focus)="openDropdown()"
          (input)="onQuery($event)"
          (keydown.escape)="open.set(false)"
        />
        @if (open()) {
          <div class="listbox" role="listbox">
            @if (filtered().length === 0) {
              <div class="empty">No matches for "{{ query() }}"</div>
            } @else {
              @for (opt of filtered(); track opt.value) {
                <button
                  type="button"
                  role="option"
                  class="opt"
                  [class.selected]="value() === opt.value"
                  (click)="choose(opt)"
                >
                  <span>{{ opt.label }}</span>
                  @if (value() === opt.value) {
                    <span class="check">✓</span>
                  }
                </button>
              }
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .field {
        display: grid;
      }
      .label {
        margin-bottom: 6px;
        font-size: var(--text-sm);
        font-weight: 500;
      }
      .cb-root {
        position: relative;
      }
      .input {
        width: 100%;
        min-height: var(--control-height-md);
        padding: 0 var(--space-3);
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font: inherit;
        font-size: var(--text-field);
        outline: none;
      }
      .input:focus {
        border-color: var(--accent);
      }
      .listbox {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        right: 0;
        z-index: 40;
        max-height: 220px;
        overflow: auto;
        padding: 4px;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface-raised);
        box-shadow: var(--shadow-floating);
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .opt {
        display: flex;
        justify-content: space-between;
        padding: 7px 10px;
        border: 0;
        border-radius: calc(var(--radius-control) - 4px);
        background: transparent;
        color: var(--foreground);
        font: inherit;
        font-size: var(--text-sm);
        text-align: left;
        cursor: pointer;
      }
      .opt:hover {
        background: var(--surface-muted);
      }
      .opt.selected {
        background: var(--accent-subtle);
        color: var(--accent-strong);
        font-weight: 500;
      }
      .check {
        color: var(--accent);
        font-weight: 700;
      }
      .empty {
        padding: 10px;
        font-size: var(--text-xs);
        color: var(--text-muted);
        text-align: center;
      }
    `,
  ],
})
export class ArcComboboxComponent implements ControlValueAccessor {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly label = input<string>('');
  readonly placeholder = input<string>('Search or select…');
  readonly options = input.required<ReadonlyArray<ArcSelectOption>>();
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  readonly open = signal<boolean>(false);
  readonly query = signal<string>('');
  private readonly cvaDisabled = signal<boolean>(false);

  readonly selectedLabel = computed(
    () => this.options().find((o) => o.value === this.value())?.label ?? '',
  );
  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.options();
    return this.options().filter(
      (o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q),
    );
  });

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  openDropdown(): void {
    this.query.set('');
    this.open.set(true);
  }

  onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.open.set(true);
  }

  choose(opt: ArcSelectOption): void {
    this.value.set(opt.value);
    this.onChangeFn(opt.value);
    this.onTouchedFn();
    this.open.set(false);
    this.query.set('');
  }

  @HostListener('document:click', ['$event'])
  onDocClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  writeValue(v: string | null): void {
    this.value.set(v ?? '');
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChangeFn = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }
  setDisabledState(d: boolean): void {
    this.cvaDisabled.set(d);
  }
}
