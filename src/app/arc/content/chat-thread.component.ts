import { Component, input, output, signal } from '@angular/core';
import { ArcAvatarComponent } from '../identity/avatar.component';

export interface ArcChatMessage {
  id: string;
  sender: string;
  body: string;
  timestamp: string;
  mine?: boolean;
}

@Component({
  selector: 'arc-chat-thread',
  standalone: true,
  imports: [ArcAvatarComponent],
  template: `
    <div class="thread">
      <div class="messages" role="log" aria-live="polite">
        @for (msg of messages(); track msg.id) {
          <div class="msg" [class.mine]="msg.mine">
            @if (!msg.mine) {
              <arc-avatar [name]="msg.sender" size="xs" />
            }
            <div class="bubble-wrap">
              <div class="meta">
                <span class="sender">{{ msg.sender }}</span>
                <span class="time">{{ msg.timestamp }}</span>
              </div>
              <div class="bubble">{{ msg.body }}</div>
            </div>
          </div>
        }
      </div>

      @if (showComposer()) {
        <form class="composer" (submit)="send($event)">
          <input
            type="text"
            class="input"
            [value]="draft()"
            [placeholder]="placeholder()"
            (input)="onInput($event)"
          />
          <button type="submit" class="send-btn" [disabled]="!draft().trim()">Send</button>
        </form>
      }
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .thread {
        display: flex;
        flex-direction: column;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        overflow: hidden;
        font-family: var(--font-body);
      }
      .messages {
        display: flex;
        flex-direction: column;
        gap: 12px;
        max-height: 250px;
        overflow-y: auto;
        padding: var(--space-4);
      }
      .msg { display: flex; align-items: flex-end; gap: 8px; }
      .msg.mine { justify-content: flex-end; }
      .bubble-wrap { max-width: 78%; display: flex; flex-direction: column; gap: 3px; }
      .msg.mine .bubble-wrap { align-items: flex-end; }
      .meta { display: flex; gap: 6px; font-size: 11px; color: var(--text-muted); }
      .bubble {
        padding: 8px 12px;
        border-radius: 14px;
        border: 1px solid var(--border);
        background: var(--surface-muted);
        color: var(--foreground);
        font-size: var(--text-sm);
        line-height: 1.4;
      }
      .msg.mine .bubble {
        border-color: var(--accent);
        background: var(--accent);
        color: var(--accent-foreground);
      }
      .composer {
        display: flex;
        gap: 8px;
        padding: 10px;
        border-top: 1px solid var(--border-subtle);
        background: var(--surface);
      }
      .input {
        flex: 1;
        height: var(--control-height-sm);
        padding: 0 11px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
      }
      .send-btn {
        height: var(--control-height-sm);
        padding: 0 13px;
        border: 0;
        border-radius: var(--radius-control);
        background: var(--accent);
        color: var(--accent-foreground);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
      .send-btn:disabled { opacity: 0.45; cursor: not-allowed; }
    `,
  ],
})
export class ArcChatThreadComponent {
  readonly messages = input.required<ReadonlyArray<ArcChatMessage>>();
  readonly showComposer = input<boolean>(true);
  readonly placeholder = input<string>('Write a note...');

  readonly messageSent = output<string>();
  readonly draft = signal('');

  onInput(event: Event): void {
    this.draft.set((event.target as HTMLInputElement).value);
  }

  send(event: Event): void {
    event.preventDefault();
    const text = this.draft().trim();
    if (!text) return;
    this.messageSent.emit(text);
    this.draft.set('');
  }
}
