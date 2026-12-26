import { Component, input } from '@angular/core';

@Component({
  selector: 'arc-text-shimmer',
  standalone: true,
  template: `<span class="shimmer">{{ text() }}</span>`,
  styles: [
    `
      :host { display: inline-block; }
      .shimmer {
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        background: linear-gradient(
          110deg,
          var(--text-muted) 25%,
          var(--foreground) 50%,
          var(--text-muted) 75%
        );
        background-size: 220% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: arc-shimmer 2.1s linear infinite;
      }
      @keyframes arc-shimmer {
        from { background-position: 100% 0; }
        to { background-position: -100% 0; }
      }
      @media (prefers-reduced-motion: reduce) {
        .shimmer { animation: none; color: var(--text-secondary); background: none; }
      }
    `,
  ],
})
export class ArcTextShimmerComponent {
  readonly text = input.required<string>();
}
