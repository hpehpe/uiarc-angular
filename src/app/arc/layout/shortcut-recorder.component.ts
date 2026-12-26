import { Component, input, model, signal } from '@angular/core';
import { ArcKbdComponent } from './kbd.component';

@Component({
  selector: 'arc-shortcut-recorder',
  standalone: true,
  imports: [ArcKbdComponent],
  template: `
    <div class="sr">
      @if (label()) {
        <span class="lbl">{{ label() }}</span>
      }
      <button
        type="button"
        class="box"
        [class.recording]="recording()"
        (click)="recording.set(true)"
        (blur)="recording.set(false)"
        (keydown)="onKey($event)"
      >
        @if (recording()) {
          <span class="prompt">Press key combination...</span>
        } @else if (shortcut()) {
          <arc-kbd [keys]="shortcut()" />
        } @else {
          <span class="prompt">Click to record</span>
        }
      </button>
      @if (shortcut()) {
        <button type="button" class="clear" aria-label="Clear shortcut" (click)="shortcut.set('')">Clear</button>
      }
    </div>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .sr { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-body); }
      .lbl { font-size: var(--text-xs); font-weight: 500; color: var(--text-secondary); }
      .box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 146px;
        height: var(--control-height-sm);
        padding: 0 12px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        cursor: pointer;
      }
      .box.recording { border-color: var(--accent); background: var(--accent-subtle); }
      .prompt { font-size: var(--text-xs); color: var(--text-muted); }
      .clear {
        border: 0;
        padding: 4px 7px;
        border-radius: 7px;
        background: transparent;
        color: var(--text-muted);
        font-size: var(--text-xs);
        cursor: pointer;
      }
      .clear:hover { background: var(--surface-muted); color: var(--foreground); }
    `,
  ],
})
export class ArcShortcutRecorderComponent {
  readonly label = input<string>('');
  readonly shortcut = model<string>('');
  readonly recording = signal(false);

  onKey(event: KeyboardEvent): void {
    if (!this.recording()) return;
    event.preventDefault();
    event.stopPropagation();

    if (event.key === 'Escape') {
      this.recording.set(false);
      return;
    }
    if (['Meta', 'Control', 'Alt', 'Shift'].includes(event.key)) return;

    const parts: string[] = [];
    if (event.metaKey) parts.push('⌘');
    if (event.ctrlKey) parts.push('Ctrl');
    if (event.altKey) parts.push('⌥');
    if (event.shiftKey) parts.push('Shift');
    parts.push(event.key.length === 1 ? event.key.toUpperCase() : event.key);

    this.shortcut.set(parts.join(' '));
    this.recording.set(false);
  }
}
