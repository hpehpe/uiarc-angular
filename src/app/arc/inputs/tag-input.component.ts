import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-tag-input',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcTagInputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="field">
      @if (label()) {
        <span class="label">{{ label() }}</span>
      }
      <div class="box">
        @for (tag of tags(); track tag) {
          <span class="v2-badge" data-tone="blue">
            <span>{{ tag }}</span>
            <button type="button" class="rm" [attr.aria-label]="'Remove ' + tag" (click)="remove(tag)">✕</button>
          </span>
        }
        <input
          type="text"
          class="inline-input"
          [attr.placeholder]="tags().length === 0 ? placeholder() : 'Add…'"
          [value]="draft()"
          (input)="draft.set($any($event.target).value)"
          (keydown)="onKeydown($event)"
        />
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
      .box {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        min-height: var(--control-height-md);
        padding: 5px 8px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
      }
      .box:focus-within {
        border-color: var(--accent);
      }
      .rm {
        border: 0;
        background: transparent;
        color: inherit;
        cursor: pointer;
        font-size: 10px;
        padding: 0 2px;
      }
      .inline-input {
        flex: 1;
        min-width: 90px;
        border: 0;
        background: transparent;
        color: var(--foreground);
        font: inherit;
        font-size: var(--text-sm);
        outline: none;
      }
    `,
  ],
})
export class ArcTagInputComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly placeholder = input<string>('Type and press Enter…');
  readonly tags = model<string[]>([]);
  readonly draft = signal<string>('');

  private onChangeFn: (v: string[]) => void = () => {};
  private onTouchedFn: () => void = () => {};

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      const clean = this.draft().trim().replace(/,+$/, '');
      if (clean && !this.tags().includes(clean)) {
        const next = [...this.tags(), clean];
        this.tags.set(next);
        this.onChangeFn(next);
      }
      this.draft.set('');
      this.onTouchedFn();
    } else if (event.key === 'Backspace' && !this.draft() && this.tags().length > 0) {
      const next = this.tags().slice(0, -1);
      this.tags.set(next);
      this.onChangeFn(next);
    }
  }

  remove(tag: string): void {
    const next = this.tags().filter((t) => t !== tag);
    this.tags.set(next);
    this.onChangeFn(next);
  }

  writeValue(v: string[] | null): void {
    this.tags.set(Array.isArray(v) ? v : []);
  }
  registerOnChange(fn: (v: string[]) => void): void {
    this.onChangeFn = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }
}
