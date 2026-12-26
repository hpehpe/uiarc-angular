import { Component, input, output } from '@angular/core';

export type ArcButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ArcButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'arc-button',
  standalone: true,
  template: `
    <button
      [attr.type]="type()"
      class="arc-btn"
      [class.primary]="variant() === 'primary'"
      [class.secondary]="variant() === 'secondary'"
      [class.ghost]="variant() === 'ghost'"
      [class.danger]="variant() === 'danger'"
      [class.sm]="size() === 'sm'"
      [class.md]="size() === 'md'"
      [class.lg]="size() === 'lg'"
      [class.icon-only]="iconOnly()"
      [disabled]="disabled()"
      [attr.aria-busy]="loading() || null"
      [attr.aria-disabled]="loading() || disabled() || null"
      [attr.aria-label]="ariaLabel()"
      (click)="handleClick($event)"
    >
      @if (loading()) {
        <span class="loader" aria-hidden="true"><span class="spinner"></span></span>
      }
      <span class="label-slot" [class.loading-label]="loading()">
        <ng-content />
      </span>
    </button>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
      }
      .arc-btn {
        --btn-step: black;
        --btn-step-amount: 9%;
        --button-size: var(--control-height-md);
        position: relative;
        display: inline-flex;
        min-height: var(--button-size);
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: 1px solid transparent;
        border-radius: var(--radius-control);
        padding: 0 var(--space-4);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        line-height: var(--leading-body);
        letter-spacing: 0;
        white-space: nowrap;
        cursor: pointer;
        touch-action: manipulation;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition: color var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard),
          border-color var(--duration-fast) var(--ease-standard),
          opacity var(--duration-fast) var(--ease-standard),
          transform var(--duration-instant) var(--ease-spring);
      }
      :host-context(:root[data-theme='dark']) .arc-btn {
        --btn-step: white;
        --btn-step-amount: 8%;
      }
      .arc-btn:active:not(:disabled):not([aria-busy='true']) {
        transform: scale(var(--press-scale, 0.97));
      }
      .arc-btn:disabled {
        cursor: not-allowed;
        opacity: 0.52;
      }
      .arc-btn[aria-busy='true'] {
        cursor: progress;
      }
      .primary {
        color: var(--accent-foreground);
        background: var(--accent);
        border-color: var(--accent);
      }
      .secondary {
        color: var(--foreground);
        background: var(--surface);
        border-color: color-mix(in oklab, var(--border) 65%, var(--surface));
      }
      .ghost {
        color: var(--text-secondary);
        background: transparent;
        border-color: transparent;
      }
      .danger {
        color: var(--danger);
        background: var(--surface);
        border-color: color-mix(in oklab, var(--border) 65%, var(--surface));
      }
      .secondary:disabled,
      .danger:disabled {
        opacity: 1;
        color: var(--text-muted);
        background: var(--surface-muted);
        border-color: var(--border);
      }
      .danger:disabled {
        color: color-mix(in oklab, var(--danger) 55%, var(--surface-muted));
      }
      .ghost:disabled {
        opacity: 1;
        color: var(--text-muted);
      }
      @media (hover: hover) and (pointer: fine) {
        .primary:hover:not(:disabled) {
          background: color-mix(in oklab, var(--accent) calc(100% - var(--btn-step-amount)), var(--btn-step));
          border-color: color-mix(in oklab, var(--accent) calc(100% - var(--btn-step-amount)), var(--btn-step));
        }
        .secondary:hover:not(:disabled),
        .danger:hover:not(:disabled) {
          background: color-mix(in oklab, var(--surface) calc(100% - var(--btn-step-amount) / 2), var(--btn-step));
          border-color: color-mix(in oklab, var(--border) calc(100% - var(--btn-step-amount)), var(--btn-step));
        }
        .ghost:hover:not(:disabled) {
          color: var(--foreground);
          background: color-mix(in oklab, var(--surface) calc(100% - var(--btn-step-amount) / 2), var(--btn-step));
        }
      }
      .sm {
        --button-size: var(--control-height-sm);
        border-radius: calc(var(--radius-control) - 1px);
        padding-inline: 12px;
      }
      .lg {
        --button-size: var(--control-height-lg);
        padding-inline: 18px;
      }
      .icon-only {
        flex: none;
        width: var(--button-size);
        height: var(--button-size);
        padding: 0;
      }
      .label-slot {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        transition: opacity var(--duration-fast) var(--ease-standard);
      }
      .loading-label {
        opacity: 0;
      }
      .loader {
        position: absolute;
        left: 50%;
        top: 50%;
        display: grid;
        width: var(--space-4);
        height: var(--space-4);
        margin: calc(var(--space-4) / -2);
      }
      .spinner {
        border: 1.5px solid currentColor;
        border-right-color: transparent;
        border-radius: 50%;
        animation: arc-spin 0.7s linear infinite;
      }
      @keyframes arc-spin {
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .arc-btn {
          transition: none;
        }
        .spinner {
          animation-duration: 0.01ms;
          animation-iteration-count: 1;
        }
      }
    `,
  ],
})
export class ArcButtonComponent {
  readonly variant = input<ArcButtonVariant>('primary');
  readonly size = input<ArcButtonSize>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly iconOnly = input<boolean>(false);
  readonly loading = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly ariaLabel = input<string | null>(null);

  readonly clicked = output<MouseEvent>();

  handleClick(event: MouseEvent): void {
    if (this.loading() || this.disabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.clicked.emit(event);
  }
}
