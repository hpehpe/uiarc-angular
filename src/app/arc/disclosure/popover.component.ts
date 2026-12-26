import { Component, ElementRef, HostListener, inject, input, signal } from '@angular/core';
import { ArcButtonComponent, type ArcButtonSize, type ArcButtonVariant } from '../actions/button.component';

@Component({
  selector: 'arc-popover',
  standalone: true,
  imports: [ArcButtonComponent],
  template: `
    <div class="pop-root">
      <arc-button [variant]="triggerVariant()" [size]="triggerSize()" (clicked)="open.set(!open())">
        {{ triggerLabel() }}
      </arc-button>
      @if (open()) {
        <div class="pop-panel" [class.align-right]="align() === 'right'">
          <ng-content />
        </div>
      }
    </div>
  `,
  styles: [
    `
      .pop-root {
        position: relative;
        display: inline-block;
      }
      .pop-panel {
        position: absolute;
        top: calc(100% + 8px);
        left: 0;
        z-index: 40;
        min-width: 240px;
        padding: var(--space-4);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface-raised);
        box-shadow: var(--shadow-floating);
        animation: arc-pop-in var(--duration-spring) var(--ease-spring) both;
      }
      .pop-panel.align-right {
        left: auto;
        right: 0;
      }
      @keyframes arc-pop-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.97);
        }
      }
    `,
  ],
})
export class ArcPopoverComponent {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly triggerLabel = input<string>('Open Popover');
  readonly triggerVariant = input<ArcButtonVariant>('secondary');
  readonly triggerSize = input<ArcButtonSize>('sm');
  readonly align = input<'left' | 'right'>('left');

  readonly open = signal<boolean>(false);

  @HostListener('document:click', ['$event'])
  onDocClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }
}
