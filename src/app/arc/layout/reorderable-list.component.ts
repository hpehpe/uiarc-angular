import { Component, input, model, signal } from '@angular/core';

export interface ArcReorderItem {
  id: string;
  label: string;
  meta?: string;
}

@Component({
  selector: 'arc-reorderable-list',
  standalone: true,
  template: `
    <ul class="list" [attr.aria-label]="ariaLabel()">
      @for (item of items(); track item.id; let idx = $index; let first = $first; let last = $last) {
        <li
          class="row"
          draggable="true"
          [class.dragging]="dragIndex() === idx"
          (dragstart)="dragIndex.set(idx)"
          (dragover)="onDragOver($event, idx)"
          (dragend)="dragIndex.set(null)"
        >
          <span class="grip" aria-hidden="true">⋮⋮</span>
          <span class="lbl">{{ item.label }}</span>
          @if (item.meta) {
            <span class="meta">{{ item.meta }}</span>
          }
          <div class="btns">
            <button type="button" class="mv" [disabled]="first" aria-label="Move up" (click)="move(idx, idx - 1)">↑</button>
            <button type="button" class="mv" [disabled]="last" aria-label="Move down" (click)="move(idx, idx + 1)">↓</button>
          </div>
        </li>
      }
    </ul>
  `,
  styles: [
    `
      :host { display: block; }
      .list {
        margin: 0;
        padding: 6px;
        list-style: none;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-family: var(--font-body);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border: 1px solid var(--border-subtle);
        border-radius: 10px;
        background: var(--surface);
        cursor: grab;
        transition: background-color var(--duration-fast) var(--ease-standard),
          opacity var(--duration-fast) var(--ease-standard);
      }
      .row:hover { background: var(--surface-muted); }
      .row.dragging { opacity: 0.45; }
      .grip { color: var(--text-muted); font-size: 12px; letter-spacing: -1px; }
      .lbl { flex: 1; font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .meta { font-size: var(--text-xs); color: var(--text-muted); }
      .btns { display: inline-flex; gap: 3px; }
      .mv {
        width: 24px;
        height: 24px;
        border: 1px solid var(--border);
        border-radius: 6px;
        background: var(--surface);
        color: var(--text-secondary);
        font-size: 11px;
        cursor: pointer;
      }
      .mv:disabled { opacity: 0.35; cursor: not-allowed; }
    `,
  ],
})
export class ArcReorderableListComponent {
  readonly ariaLabel = input<string>('Reorderable list');
  readonly items = model.required<ArcReorderItem[]>();
  readonly dragIndex = signal<number | null>(null);

  onDragOver(event: DragEvent, targetIndex: number): void {
    event.preventDefault();
    const from = this.dragIndex();
    if (from === null || from === targetIndex) return;
    this.move(from, targetIndex);
    this.dragIndex.set(targetIndex);
  }

  move(from: number, to: number): void {
    const cur = [...this.items()];
    if (from < 0 || to < 0 || from >= cur.length || to >= cur.length) return;
    const [moved] = cur.splice(from, 1);
    cur.splice(to, 0, moved);
    this.items.set(cur);
  }
}
