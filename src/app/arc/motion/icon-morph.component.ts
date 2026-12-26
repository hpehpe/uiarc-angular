import { Component, input, model } from '@angular/core';

export type ArcMorphIconPair = 'menu-close' | 'play-pause' | 'plus-check';

@Component({
  selector: 'arc-icon-morph',
  standalone: true,
  template: `
    <button
      type="button"
      class="morph-btn"
      [class.toggled]="toggled()"
      [attr.aria-pressed]="toggled()"
      [attr.aria-label]="ariaLabel()"
      (click)="toggled.update(v => !v)"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        @if (pair() === 'menu-close') {
          <path class="bar top" d="M2.5 4.5H13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          <path class="bar mid" d="M2.5 8H13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          <path class="bar bot" d="M2.5 11.5H13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        } @else if (pair() === 'play-pause') {
          @if (!toggled()) {
            <path d="M5 3.5L12.5 8L5 12.5V3.5Z" fill="currentColor" />
          } @else {
            <rect x="4.2" y="3.5" width="2.6" height="9" rx="1" fill="currentColor" />
            <rect x="9.2" y="3.5" width="2.6" height="9" rx="1" fill="currentColor" />
          }
        } @else {
          @if (!toggled()) {
            <path d="M8 3.2V12.8M3.2 8H12.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          } @else {
            <path d="M3.2 8.2L6.4 11.4L12.8 4.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
          }
        }
      </svg>
    </button>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .morph-btn {
        display: inline-grid;
        place-items: center;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        cursor: pointer;
        transition: background-color var(--duration-fast) var(--ease-standard),
          border-color var(--duration-fast) var(--ease-standard);
      }
      .morph-btn:hover { background: var(--surface-muted); }
      .morph-btn.toggled { border-color: var(--accent); color: var(--accent); }
      .bar {
        transform-origin: center;
        transition: transform var(--duration-spring) var(--ease-spring),
          opacity var(--duration-fast) var(--ease-standard);
      }
      .toggled .bar.top { transform: translateY(3.5px) rotate(45deg); }
      .toggled .bar.mid { opacity: 0; }
      .toggled .bar.bot { transform: translateY(-3.5px) rotate(-45deg); }
    `,
  ],
})
export class ArcIconMorphComponent {
  readonly pair = input<ArcMorphIconPair>('menu-close');
  readonly ariaLabel = input<string>('Toggle icon');
  readonly toggled = model<boolean>(false);
}
