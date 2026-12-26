import { Component, OnDestroy, input, output, signal } from '@angular/core';

@Component({
  selector: 'arc-hold-to-confirm',
  standalone: true,
  template: `
    <button
      type="button"
      class="hold-btn"
      [class.completed]="completed()"
      [disabled]="disabled()"
      (pointerdown)="startHold()"
      (pointerup)="cancelHold()"
      (pointerleave)="cancelHold()"
      (pointercancel)="cancelHold()"
      (keydown.space)="startHold()"
      (keyup.space)="cancelHold()"
    >
      <span class="fill" [style.width.%]="progress()" aria-hidden="true"></span>
      <span class="lbl">
        {{ completed() ? doneLabel() : holding() ? holdingLabel() : label() }}
      </span>
    </button>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .hold-btn {
        position: relative;
        overflow: hidden;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: var(--control-height-md);
        padding: 0 var(--space-4);
        border: 1px solid color-mix(in oklab, var(--danger) 35%, var(--border));
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--danger);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        user-select: none;
        cursor: pointer;
      }
      .hold-btn.completed {
        border-color: var(--danger);
        background: var(--danger);
        color: #fff;
      }
      .fill {
        position: absolute;
        inset: 0 auto 0 0;
        background: color-mix(in oklab, var(--danger) 20%, transparent);
        pointer-events: none;
      }
      .lbl { position: relative; z-index: 1; }
    `,
  ],
})
export class ArcHoldToConfirmComponent implements OnDestroy {
  readonly label = input<string>('Hold to archive');
  readonly holdingLabel = input<string>('Keep holding...');
  readonly doneLabel = input<string>('Archived');
  readonly holdMs = input<number>(900);
  readonly disabled = input<boolean>(false);

  readonly confirmed = output<void>();

  readonly holding = signal(false);
  readonly completed = signal(false);
  readonly progress = signal(0);

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private startAt = 0;

  startHold(): void {
    if (this.disabled() || this.holding()) return;
    this.completed.set(false);
    this.holding.set(true);
    this.startAt = Date.now();
    this.progress.set(5);
    this.intervalId = setInterval(() => {
      const elapsed = Date.now() - this.startAt;
      const pct = Math.min(100, Math.round((elapsed / Math.max(200, this.holdMs())) * 100));
      this.progress.set(pct);
      if (pct >= 100) {
        this.finishHold();
      }
    }, 30);
  }

  cancelHold(): void {
    if (!this.holding()) return;
    this.clearTimer();
    this.holding.set(false);
    if (!this.completed()) this.progress.set(0);
  }

  private finishHold(): void {
    this.clearTimer();
    this.holding.set(false);
    this.completed.set(true);
    this.progress.set(100);
    this.confirmed.emit();
  }

  private clearTimer(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }
}
