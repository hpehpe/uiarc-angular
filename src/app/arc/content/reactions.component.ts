import { Component, input, model } from '@angular/core';

export interface ArcReactionItem {
  emoji: string;
  count: number;
  reacted?: boolean;
}

@Component({
  selector: 'arc-reactions',
  standalone: true,
  template: `
    <div class="reactions" role="group" aria-label="Reactions">
      @for (item of items(); track item.emoji) {
        <button
          type="button"
          class="pill"
          [class.active]="item.reacted"
          [attr.aria-pressed]="!!item.reacted"
          (click)="toggle(item.emoji)"
        >
          <span class="emoji">{{ item.emoji }}</span>
          <span class="cnt">{{ item.count }}</span>
        </button>
      }
      @if (quickAdd().length > 0) {
        <div class="quick">
          @for (emoji of quickAdd(); track emoji) {
            <button type="button" class="add-btn" [attr.aria-label]="'React with ' + emoji" (click)="toggle(emoji)">
              {{ emoji }}
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .reactions { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px; font-family: var(--font-body); }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 28px;
        padding: 0 9px;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        color: var(--foreground);
        font-size: var(--text-xs);
        cursor: pointer;
        transition: all var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .pill:active { transform: scale(0.94); }
      .pill.active {
        border-color: var(--accent);
        background: var(--accent-subtle);
        color: var(--accent-strong);
      }
      .cnt { font-weight: 600; font-variant-numeric: tabular-nums; }
      .quick { display: inline-flex; gap: 2px; margin-left: 4px; }
      .add-btn {
        width: 26px;
        height: 26px;
        border: 1px dashed var(--border);
        border-radius: 50%;
        background: transparent;
        font-size: 12px;
        cursor: pointer;
      }
      .add-btn:hover { background: var(--surface-muted); }
    `,
  ],
})
export class ArcReactionsComponent {
  readonly items = model.required<ArcReactionItem[]>();
  readonly quickAdd = input<ReadonlyArray<string>>(['👍', '🎉', '👀']);

  toggle(emoji: string): void {
    const list = this.items();
    const existing = list.find((r) => r.emoji === emoji);
    if (!existing) {
      this.items.set([...list, { emoji, count: 1, reacted: true }]);
      return;
    }
    const nextReacted = !existing.reacted;
    const nextCount = Math.max(0, existing.count + (nextReacted ? 1 : -1));
    if (nextCount === 0) {
      this.items.set(list.filter((r) => r.emoji !== emoji));
    } else {
      this.items.set(
        list.map((r) => (r.emoji === emoji ? { ...r, count: nextCount, reacted: nextReacted } : r)),
      );
    }
  }
}
