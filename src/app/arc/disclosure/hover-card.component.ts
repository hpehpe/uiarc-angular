import { Component, OnDestroy, input, signal } from '@angular/core';

@Component({
  selector: 'arc-hover-card',
  standalone: true,
  template: `
    <span
      class="hc-root"
      (mouseenter)="scheduleOpen()"
      (mouseleave)="scheduleClose()"
      (focusin)="scheduleOpen()"
      (focusout)="scheduleClose()"
    >
      <span class="hc-trigger">
        <ng-content select="[arcHoverTrigger]" />
      </span>
      @if (open()) {
        <div
          class="hc-card"
          [class.align-right]="align() === 'right'"
          role="tooltip"
          (mouseenter)="cancelTimers()"
          (mouseleave)="scheduleClose()"
        >
          <ng-content />
        </div>
      }
    </span>
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }
      .hc-root {
        position: relative;
        display: inline-flex;
      }
      .hc-card {
        position: absolute;
        top: calc(100% + 8px);
        left: 0;
        z-index: 45;
        min-width: 240px;
        max-width: 320px;
        padding: var(--space-4);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
        font-family: var(--font-body);
      }
      .hc-card.align-right {
        left: auto;
        right: 0;
      }
    `,
  ],
})
export class ArcHoverCardComponent implements OnDestroy {
  readonly openDelayMs = input<number>(180);
  readonly closeDelayMs = input<number>(160);
  readonly align = input<'left' | 'right'>('left');

  readonly open = signal(false);
  private timer: ReturnType<typeof setTimeout> | null = null;

  scheduleOpen(): void {
    this.cancelTimers();
    this.timer = setTimeout(() => this.open.set(true), this.openDelayMs());
  }

  scheduleClose(): void {
    this.cancelTimers();
    this.timer = setTimeout(() => this.open.set(false), this.closeDelayMs());
  }

  cancelTimers(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  ngOnDestroy(): void {
    this.cancelTimers();
  }
}
