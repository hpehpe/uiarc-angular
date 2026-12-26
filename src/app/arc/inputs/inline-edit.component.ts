import { Component, input, model, output, signal } from '@angular/core';

@Component({
  selector: 'arc-inline-edit',
  standalone: true,
  template: `
    @if (editing()) {
      <div class="edit-row">
        <input
          type="text"
          class="edit-input"
          [value]="draft()"
          [placeholder]="placeholder()"
          (input)="onInput($event)"
          (keydown.enter)="commit()"
          (keydown.escape)="cancel()"
          (blur)="commit()"
          autofocus
        />
      </div>
    } @else {
      <button
        type="button"
        class="display-btn"
        [disabled]="disabled()"
        [attr.aria-label]="'Edit ' + (value() || placeholder())"
        (click)="startEdit()"
      >
        <span [class.empty]="!value()">{{ value() || placeholder() }}</span>
        <svg class="pencil" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
          <path d="M8.8 2.2L10.8 4.2L4.4 10.6H2.4V8.6L8.8 2.2Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" />
        </svg>
      </button>
    }
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }
      .display-btn {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        min-height: 32px;
        padding: 4px 9px;
        border: 1px solid transparent;
        border-radius: 9px;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        cursor: pointer;
        transition: background-color var(--duration-fast) var(--ease-standard),
          border-color var(--duration-fast) var(--ease-standard);
      }
      .display-btn:hover:not(:disabled) {
        background: var(--surface-muted);
        border-color: var(--border);
      }
      .display-btn:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
      .empty {
        color: var(--text-muted);
        font-weight: 400;
      }
      .pencil {
        color: var(--text-muted);
        opacity: 0.55;
      }
      .display-btn:hover .pencil {
        opacity: 1;
        color: var(--foreground);
      }
      .edit-input {
        min-height: 32px;
        padding: 0 9px;
        border: 1px solid var(--accent);
        border-radius: 9px;
        background: var(--surface);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        outline: none;
      }
    `,
  ],
})
export class ArcInlineEditComponent {
  readonly value = model<string>('');
  readonly placeholder = input<string>('Click to edit...');
  readonly disabled = input<boolean>(false);

  readonly saved = output<string>();

  readonly editing = signal(false);
  readonly draft = signal('');

  startEdit(): void {
    if (this.disabled()) return;
    this.draft.set(this.value());
    this.editing.set(true);
  }

  onInput(event: Event): void {
    this.draft.set((event.target as HTMLInputElement).value);
  }

  commit(): void {
    if (!this.editing()) return;
    const next = this.draft().trim();
    this.editing.set(false);
    if (next !== this.value()) {
      this.value.set(next);
      this.saved.emit(next);
    }
  }

  cancel(): void {
    this.editing.set(false);
    this.draft.set(this.value());
  }
}
