import { Component, OnDestroy, input, output, signal } from '@angular/core';
import { ArcButtonComponent } from './button.component';

export type ArcConfirmPhase = 'idle' | 'confirming' | 'done';

@Component({
  selector: 'arc-confirm-morph',
  standalone: true,
  imports: [ArcButtonComponent],
  template: `
    <div class="morph-shell" [attr.data-phase]="phase()">
      @if (phase() === 'idle') {
        <arc-button variant="danger" [size]="size()" (clicked)="enterConfirm()">
          {{ label() }}
        </arc-button>
      } @else if (phase() === 'confirming') {
        <div class="confirm-bar" role="group" [attr.aria-label]="confirmLabel()">
          <span class="prompt">{{ confirmLabel() }}</span>
          <arc-button variant="danger" [size]="size()" (clicked)="confirmAction()">
            Yes, Confirm
          </arc-button>
          <arc-button variant="ghost" [size]="size()" (clicked)="cancel()">
            Cancel
          </arc-button>
        </div>
      } @else {
        <div class="done-bar">
          <span class="done-badge">✓ {{ doneLabel() }}</span>
          @if (allowUndo()) {
            <arc-button variant="ghost" size="sm" (clicked)="undo()">Undo</arc-button>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .morph-shell {
        display: inline-flex;
        align-items: center;
      }
      .confirm-bar,
      .done-bar {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        padding: 3px 4px 3px var(--space-3);
        border: 1px solid color-mix(in oklab, var(--danger) 28%, var(--border));
        border-radius: var(--radius-control);
        background: color-mix(in oklab, var(--danger) 6%, var(--surface));
        animation: arc-morph-in var(--duration-spring) var(--ease-spring) both;
      }
      .done-bar {
        border-color: color-mix(in oklab, var(--success) 28%, var(--border));
        background: color-mix(in oklab, var(--success) 7%, var(--surface));
      }
      .prompt {
        font-size: var(--text-xs);
        font-weight: 500;
        color: var(--foreground);
      }
      .done-badge {
        font-size: var(--text-xs);
        font-weight: 600;
        color: var(--success);
        padding-right: var(--space-1);
      }
      @keyframes arc-morph-in {
        from {
          opacity: 0;
          transform: scale(0.96);
        }
      }
    `,
  ],
})
export class ArcConfirmMorphComponent implements OnDestroy {
  readonly label = input<string>('Delete');
  readonly confirmLabel = input<string>('Confirm delete?');
  readonly doneLabel = input<string>('Deleted');
  readonly size = input<'sm' | 'md'>('sm');
  readonly allowUndo = input<boolean>(true);
  readonly resetAfterMs = input<number>(4000);

  readonly confirmed = output<void>();
  readonly undone = output<void>();

  readonly phase = signal<ArcConfirmPhase>('idle');
  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnDestroy(): void {
    if (this.resetTimer) clearTimeout(this.resetTimer);
  }

  enterConfirm(): void {
    this.phase.set('confirming');
  }

  cancel(): void {
    this.phase.set('idle');
  }

  confirmAction(): void {
    this.phase.set('done');
    this.confirmed.emit();
    if (this.resetTimer) clearTimeout(this.resetTimer);
    if (this.resetAfterMs() > 0) {
      this.resetTimer = setTimeout(() => this.phase.set('idle'), this.resetAfterMs());
    }
  }

  undo(): void {
    if (this.resetTimer) clearTimeout(this.resetTimer);
    this.phase.set('idle');
    this.undone.emit();
  }
}
