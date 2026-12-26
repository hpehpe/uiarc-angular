import { Component, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'arc-rich-text-editor',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ArcRichTextEditorComponent),
      multi: true,
    },
  ],
  template: `
    <div class="rte">
      @if (label()) {
        <label class="lbl">{{ label() }}</label>
      }
      <div class="shell">
        <div class="toolbar" role="toolbar" aria-label="Formatting">
          <button type="button" class="tb" [disabled]="isDisabled()" (click)="wrap('**', '**')" title="Bold"><strong>B</strong></button>
          <button type="button" class="tb" [disabled]="isDisabled()" (click)="wrap('_', '_')" title="Italic"><em>I</em></button>
          <button type="button" class="tb" [disabled]="isDisabled()" (click)="wrap('\`', '\`')" title="Inline code">&lt;/&gt;</button>
          <button type="button" class="tb" [disabled]="isDisabled()" (click)="prefixLine('- ')" title="Bullet list">• List</button>
          <button type="button" class="tb" [disabled]="isDisabled()" (click)="prefixLine('## ')" title="Heading">H2</button>
          <span class="spacer"></span>
          <button type="button" class="tb mode-btn" (click)="preview.update(v => !v)">
            {{ preview() ? 'Edit' : 'Preview' }}
          </button>
        </div>

        @if (preview()) {
          <div class="preview">{{ value() || 'Nothing to preview yet.' }}</div>
        } @else {
          <textarea
            class="editor"
            [rows]="rows()"
            [disabled]="isDisabled()"
            [placeholder]="placeholder()"
            [value]="value()"
            (input)="onInput($event)"
            (blur)="onBlur()"
          ></textarea>
        }
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .rte { font-family: var(--font-body); }
      .lbl { display: block; margin-bottom: 6px; font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .shell {
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        overflow: hidden;
      }
      .shell:focus-within { border-color: var(--accent); }
      .toolbar {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px 8px;
        border-bottom: 1px solid var(--border-subtle);
        background: var(--surface-muted);
      }
      .tb {
        height: 26px;
        padding: 0 8px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--text-secondary);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        cursor: pointer;
      }
      .tb:hover:not(:disabled) { background: var(--surface); color: var(--foreground); }
      .spacer { flex: 1; }
      .mode-btn { font-weight: 600; color: var(--accent); }
      .editor,
      .preview {
        width: 100%;
        padding: 10px 12px;
        border: 0;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        line-height: 1.5;
        outline: none;
        white-space: pre-wrap;
      }
      .editor { resize: vertical; }
    `,
  ],
})
export class ArcRichTextEditorComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly placeholder = input<string>('Write formatted notes...');
  readonly rows = input<number>(4);
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');
  readonly preview = signal(false);
  private readonly cvaDisabled = signal(false);

  private onChangeFn: (v: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  isDisabled(): boolean {
    return this.disabled() || this.cvaDisabled();
  }

  onInput(event: Event): void {
    const v = (event.target as HTMLTextAreaElement).value;
    this.value.set(v);
    this.onChangeFn(v);
  }

  onBlur(): void {
    this.onTouchedFn();
  }

  wrap(before: string, after: string): void {
    const next = `${this.value()}${this.value() ? ' ' : ''}${before}text${after}`;
    this.value.set(next);
    this.onChangeFn(next);
  }

  prefixLine(prefix: string): void {
    const cur = this.value();
    const next = cur ? `${cur}\n${prefix}` : prefix;
    this.value.set(next);
    this.onChangeFn(next);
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
