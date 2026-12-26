import { Component, input, output } from '@angular/core';

export type ArcActionState = 'idle' | 'pending' | 'done' | 'error';

@Component({
  selector: 'arc-action-button',
  standalone: true,
  template: `
    <button
      type="button"
      class="ab"
      [attr.data-state]="state()"
      [disabled]="disabled() || state() === 'pending'"
      [attr.aria-busy]="state() === 'pending' || null"
      (click)="triggered.emit()"
    >
      @if (state() === 'pending') {
        <span class="spin" aria-hidden="true"></span>
        <span>{{ pendingLabel() }}</span>
      } @else if (state() === 'done') {
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
          <path d="M2.5 6.8L5.2 9.4L10.5 3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>{{ doneLabel() }}</span>
      } @else if (state() === 'error') {
        <span>{{ errorLabel() }}</span>
      } @else {
        <span>{{ label() }}</span>
      }
    </button>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .ab {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        min-height: var(--control-height-md);
        padding: 0 var(--space-4);
        border: 1px solid var(--accent);
        border-radius: var(--radius-control);
        background: var(--accent);
        color: var(--accent-foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        cursor: pointer;
        transition: all var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      .ab:active:not(:disabled) { transform: scale(var(--press-scale, 0.97)); }
      .ab:disabled { opacity: 0.72; cursor: progress; }
      .ab[data-state='done'] { background: var(--success); border-color: var(--success); color: #fff; }
      .ab[data-state='error'] { background: var(--danger); border-color: var(--danger); color: #fff; }
      .spin {
        width: 13px;
        height: 13px;
        border: 1.6px solid currentColor;
        border-right-color: transparent;
        border-radius: 50%;
        animation: arc-ab-spin 0.7s linear infinite;
      }
      @keyframes arc-ab-spin { to { transform: rotate(360deg); } }
    `,
  ],
})
export class ArcActionButtonComponent {
  readonly label = input<string>('Run');
  readonly pendingLabel = input<string>('Working...');
  readonly doneLabel = input<string>('Done');
  readonly errorLabel = input<string>('Failed — retry');
  readonly state = input<ArcActionState>('idle');
  readonly disabled = input<boolean>(false);

  readonly triggered = output<void>();
}
