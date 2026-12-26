import { Component, OnDestroy, input, output, signal } from '@angular/core';
import { ArcButtonComponent, type ArcButtonSize, type ArcButtonVariant } from './button.component';

@Component({
  selector: 'arc-copy-button',
  standalone: true,
  imports: [ArcButtonComponent],
  template: `
    <arc-button
      [variant]="variant()"
      [size]="size()"
      [ariaLabel]="copied() ? copiedLabel() : label()"
      (clicked)="copy()"
    >
      <span class="glyph" [class.done]="copied()" aria-hidden="true">
        @if (copied()) {
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        } @else {
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        }
      </span>
      @if (!iconOnly()) {
        <span>{{ copied() ? copiedLabel() : label() }}</span>
      }
    </arc-button>
  `,
  styles: [
    `
      .glyph {
        display: inline-flex;
        align-items: center;
        transition: transform var(--duration-spring) var(--ease-spring), color var(--duration-fast) var(--ease-standard);
      }
      .glyph.done {
        color: var(--success);
        transform: scale(1.08);
      }
    `,
  ],
})
export class ArcCopyButtonComponent implements OnDestroy {
  readonly value = input.required<string>();
  readonly label = input<string>('Copy');
  readonly copiedLabel = input<string>('Copied');
  readonly variant = input<ArcButtonVariant>('secondary');
  readonly size = input<ArcButtonSize>('sm');
  readonly iconOnly = input<boolean>(false);
  readonly feedbackMs = input<number>(1800);

  readonly copiedChange = output<boolean>();

  readonly copied = signal<boolean>(false);
  private timer: ReturnType<typeof setTimeout> | null = null;

  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
  }

  async copy(): Promise<void> {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(this.value());
      } catch {
        // Fallback silently in restricted contexts
      }
    }
    this.copied.set(true);
    this.copiedChange.emit(true);
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.copied.set(false);
      this.copiedChange.emit(false);
    }, this.feedbackMs());
  }
}
