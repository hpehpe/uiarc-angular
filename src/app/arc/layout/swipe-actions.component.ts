import { Component, input, output, signal } from '@angular/core';

export interface ArcSwipeAction {
  id: string;
  label: string;
  tone?: 'neutral' | 'accent' | 'danger';
}

@Component({
  selector: 'arc-swipe-actions',
  standalone: true,
  template: `
    <div class="swipe-shell">
      <div class="actions" [class.open]="revealed()">
        @for (act of actions(); track act.id) {
          <button
            type="button"
            class="act-btn"
            [attr.data-tone]="act.tone ?? 'neutral'"
            (click)="trigger(act)"
          >
            {{ act.label }}
          </button>
        }
      </div>

      <div
        class="foreground"
        [class.shifted]="revealed()"
        (pointerdown)="onDown($event)"
        (pointerup)="onUp($event)"
      >
        <div class="content">
          <ng-content />
        </div>
        <button
          type="button"
          class="reveal-btn"
          [attr.aria-expanded]="revealed()"
          aria-label="Toggle row actions"
          (click)="revealed.update(v => !v)"
        >
          {{ revealed() ? 'Close' : 'Actions' }}
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .swipe-shell {
        position: relative;
        overflow: hidden;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface-muted);
      }
      .actions {
        position: absolute;
        inset: 0 0 0 auto;
        display: flex;
        align-items: stretch;
      }
      .act-btn {
        padding: 0 14px;
        border: 0;
        background: var(--surface-muted);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 600;
        cursor: pointer;
      }
      .act-btn[data-tone='accent'] { background: var(--accent); color: var(--accent-foreground); }
      .act-btn[data-tone='danger'] { background: var(--danger); color: #fff; }
      .foreground {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 14px;
        background: var(--surface);
        transition: transform var(--duration-spring) var(--ease-spring);
      }
      .foreground.shifted { transform: translateX(-144px); }
      .content { flex: 1; min-width: 0; }
      .reveal-btn {
        padding: 4px 9px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--surface-muted);
        color: var(--text-secondary);
        font-size: var(--text-xs);
        cursor: pointer;
      }
    `,
  ],
})
export class ArcSwipeActionsComponent {
  readonly actions = input.required<ReadonlyArray<ArcSwipeAction>>();
  readonly actionTriggered = output<ArcSwipeAction>();

  readonly revealed = signal(false);
  private startX = 0;

  onDown(event: PointerEvent): void {
    this.startX = event.clientX;
  }

  onUp(event: PointerEvent): void {
    const dx = event.clientX - this.startX;
    if (dx < -32) this.revealed.set(true);
    else if (dx > 32) this.revealed.set(false);
  }

  trigger(act: ArcSwipeAction): void {
    this.revealed.set(false);
    this.actionTriggered.emit(act);
  }
}
