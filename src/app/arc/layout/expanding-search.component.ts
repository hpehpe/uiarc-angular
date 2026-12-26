import { Component, input, model, output, signal } from '@angular/core';

@Component({
  selector: 'arc-expanding-search',
  standalone: true,
  template: `
    <div class="es-wrap" [class.open]="expanded()">
      <button
        type="button"
        class="icon-btn"
        [attr.aria-expanded]="expanded()"
        aria-label="Search"
        (click)="expanded.set(true)"
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <circle cx="6.7" cy="6.7" r="4.5" stroke="currentColor" stroke-width="1.4" />
          <path d="M10.2 10.2L13.2 13.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      </button>

      @if (expanded()) {
        <input
          type="search"
          class="input"
          [value]="value()"
          [placeholder]="placeholder()"
          autofocus
          (input)="onInput($event)"
          (keydown.enter)="submitted.emit(value())"
          (keydown.escape)="collapse()"
          (blur)="!value() && expanded.set(false)"
        />
      }
    </div>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .es-wrap {
        display: inline-flex;
        align-items: center;
        height: var(--control-height-sm);
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        padding: 0 4px;
        transition: width var(--duration-spring) var(--ease-spring),
          border-color var(--duration-fast) var(--ease-standard);
        width: 34px;
        overflow: hidden;
      }
      .es-wrap.open {
        width: 220px;
        border-color: var(--accent);
        padding-right: 10px;
      }
      .icon-btn {
        display: grid;
        place-items: center;
        width: 26px;
        height: 26px;
        flex: none;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--text-secondary);
        cursor: pointer;
      }
      .input {
        flex: 1;
        min-width: 0;
        border: 0;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        outline: none;
      }
    `,
  ],
})
export class ArcExpandingSearchComponent {
  readonly placeholder = input<string>('Search...');
  readonly value = model<string>('');
  readonly submitted = output<string>();
  readonly expanded = signal(false);

  onInput(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }

  collapse(): void {
    this.value.set('');
    this.expanded.set(false);
  }
}
