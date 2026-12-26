import { Component, input, model } from '@angular/core';

@Component({
  selector: 'arc-action-swap',
  standalone: true,
  template: `
    <button
      type="button"
      class="swap-btn"
      [class.active]="active()"
      [attr.aria-pressed]="active()"
      [disabled]="disabled()"
      (click)="active.update(v => !v)"
    >
      <span class="dot" aria-hidden="true"></span>
      <span>{{ active() ? activeLabel() : inactiveLabel() }}</span>
    </button>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .swap-btn {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        min-height: var(--control-height-sm);
        padding: 0 13px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        cursor: pointer;
        transition: all var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .swap-btn:active:not(:disabled) { transform: scale(0.97); }
      .swap-btn.active {
        border-color: var(--accent);
        background: var(--accent-subtle);
        color: var(--accent-strong);
      }
      .dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--text-muted);
        transition: background-color var(--duration-fast) var(--ease-standard);
      }
      .swap-btn.active .dot { background: var(--accent); }
    `,
  ],
})
export class ArcActionSwapComponent {
  readonly inactiveLabel = input<string>('Pin');
  readonly activeLabel = input<string>('Pinned');
  readonly disabled = input<boolean>(false);
  readonly active = model<boolean>(false);
}
