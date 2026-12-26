import { Component, ElementRef, HostListener, computed, forwardRef, inject, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface ArcSelectOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}

@Component({
  selector: 'arc-select',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcSelectComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <span class="label">{{ label() }}</span>
      }
      <div class="select-root">
        <button
          type="button"
          class="trigger"
          role="combobox"
          [attr.aria-expanded]="open()"
          [disabled]="isDisabled()"
          (click)="toggle()"
          (keydown.escape)="open.set(false)"
        >
          <span class="trigger-text" [class.placeholder]="!selectedOption()">
            {{ selectedOption()?.label || placeholder() }}
          </span>
          <svg class="chev" [class.flipped]="open()" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        @if (open()) {
          <div class="listbox" role="listbox">
            @for (opt of options(); track opt.value) {
              <button
                type="button"
                role="option"
                class="opt"
                [attr.aria-selected]="value() === opt.value"
                [class.selected]="value() === opt.value"
                [disabled]="opt.disabled"
                (click)="choose(opt)"
              >
                <span class="opt-main">
                  <span>{{ opt.label }}</span>
                  @if (opt.hint) {
                    <small class="opt-hint">{{ opt.hint }}</small>
                  }
                </span>
                @if (value() === opt.value) {
                  <span class="check" aria-hidden="true">✓</span>
                }
              </button>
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
        min-width: 0;
      }
      .label {
        margin-bottom: 6px;
        font-size: var(--text-sm);
        font-weight: 500;
      }
      .select-root {
        position: relative;
      }
      .trigger {
        width: 100%;
        min-height: var(--control-height-md);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-2);
        padding: 0 var(--space-3);
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font: inherit;
        font-size: var(--text-field);
        cursor: pointer;
        transition: border-color var(--duration-fast) var(--ease-standard);
      }
      .trigger:focus {
        border-color: var(--accent);
      }
      .trigger:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .placeholder {
        color: var(--text-muted);
      }
      .chev {
        color: var(--text-muted);
        transition: transform var(--duration-spring) var(--ease-spring);
      }
      .chev.flipped {
        transform: rotate(180deg);
      }
      .listbox {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        right: 0;
        z-index: 40;
        max-height: 240px;
        overflow: auto;
        padding: 4px;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface-raised);
        box-shadow: var(--shadow-floating);
        display: flex;
        flex-direction: column;
        gap: 2px;
        animation: arc-sel-in var(--duration-spring) var(--ease-spring) both;
      }
      .opt {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-2);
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
      .opt:hover:not(:disabled) {
        background: var(--surface-muted);
      }
      .opt.selected {
        background: var(--accent-subtle);
        color: var(--accent-strong);
        font-weight: 500;
      }
      .opt-main {
        display: flex;
        flex-direction: column;
      }
      .opt-hint {
        font-size: 11px;
        color: var(--text-muted);
      }
      .check {
        color: var(--accent);
        font-weight: 700;
      }
      @keyframes arc-sel-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.98);
        }
      }
    `,
  ],
})
export class ArcSelectComponent implements ControlValueAccessor {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly label = input<string>('');
  readonly placeholder = input<string>('Select an option…');
  readonly options = input.required<ReadonlyArray<ArcSelectOption>>();
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  readonly open = signal<boolean>(false);
  private readonly cvaDisabled = signal<boolean>(false);

  readonly selectedOption = computed(
    () => this.options().find((o) => o.value === this.value()) ?? null,
  );

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  toggle(): void {
    if (!this.isDisabled()) this.open.update((v) => !v);
  }

  choose(opt: ArcSelectOption): void {
    if (opt.disabled) return;
    this.value.set(opt.value);
    this.onChangeFn(opt.value);
    this.onTouchedFn();
    this.open.set(false);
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
