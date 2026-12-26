import { Component, computed, input, model, signal } from '@angular/core';

export interface ArcMentionCandidate {
  id: string;
  handle: string;
  name: string;
  role?: string;
}

@Component({
  selector: 'arc-mention-input',
  standalone: true,
  template: `
    <div class="mi">
      @if (label()) {
        <label class="lbl">{{ label() }}</label>
      }
      <textarea
        class="ta"
        [rows]="rows()"
        [value]="value()"
        [placeholder]="placeholder()"
        (input)="onInput($event)"
        (keydown.escape)="mentionQuery.set(null)"
      ></textarea>

      @if (mentionQuery() !== null && suggestions().length > 0) {
        <div class="popup" role="listbox" aria-label="Mention suggestions">
          @for (c of suggestions(); track c.id) {
            <button type="button" role="option" class="item" (click)="insertMention(c)">
              <span class="handle">&#64;{{ c.handle }}</span>
              <span class="name">{{ c.name }}</span>
              @if (c.role) {
                <span class="role">{{ c.role }}</span>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host { display: block; position: relative; }
      .mi { position: relative; display: grid; font-family: var(--font-body); }
      .lbl { margin-bottom: 6px; font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .ta {
        width: 100%;
        padding: 10px 12px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        resize: vertical;
      }
      .ta:focus { border-color: var(--accent); outline: none; }
      .popup {
        position: absolute;
        top: calc(100% + 4px);
        left: 0;
        right: 0;
        z-index: 40;
        padding: 4px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
      }
      .item {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 7px 10px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--foreground);
        font-size: var(--text-xs);
        text-align: left;
        cursor: pointer;
      }
      .item:hover { background: var(--surface-muted); }
      .handle { font-weight: 600; color: var(--accent); }
      .name { flex: 1; }
      .role { color: var(--text-muted); }
    `,
  ],
})
export class ArcMentionInputComponent {
  readonly label = input<string>('');
  readonly placeholder = input<string>('Type @ to mention a teammate...');
  readonly rows = input<number>(3);
  readonly candidates = input.required<ReadonlyArray<ArcMentionCandidate>>();
  readonly value = model<string>('');

  readonly mentionQuery = signal<string | null>(null);

  readonly suggestions = computed(() => {
    const q = this.mentionQuery();
    if (q === null) return [];
    const low = q.toLowerCase();
    return this.candidates().filter(
      (c) => c.handle.toLowerCase().includes(low) || c.name.toLowerCase().includes(low),
    );
  });

  onInput(event: Event): void {
    const text = (event.target as HTMLTextAreaElement).value;
    this.value.set(text);
    const match = /(?:^|\s)@([a-zA-Z0-9_.-]*)$/.exec(text);
    this.mentionQuery.set(match ? match[1] : null);
  }

  insertMention(candidate: ArcMentionCandidate): void {
    const cur = this.value();
    const replaced = cur.replace(/@([a-zA-Z0-9_.-]*)$/, `@${candidate.handle} `);
    this.value.set(replaced);
    this.mentionQuery.set(null);
  }
}
