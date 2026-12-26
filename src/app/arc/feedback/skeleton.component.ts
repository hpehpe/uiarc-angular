import { Component, input } from '@angular/core';

@Component({
  selector: 'arc-skeleton',
  standalone: true,
  template: `
    <span
      class="skel"
      [class.circle]="shape() === 'circle'"
      [style.width]="width()"
      [style.height]="height()"
      aria-hidden="true"
    ></span>
  `,
  styles: [
    `
      .skel {
        display: block;
        border-radius: var(--radius-control);
        background: linear-gradient(
          90deg,
          var(--surface-muted) 25%,
          color-mix(in oklab, var(--border) 60%, var(--surface-muted)) 50%,
          var(--surface-muted) 75%
        );
        background-size: 200% 100%;
        animation: arc-shimmer 1.5s var(--ease-in-out) infinite;
      }
      .skel.circle {
        border-radius: 50%;
      }
      @keyframes arc-shimmer {
        0% {
          background-position: 200% 0;
        }
        100% {
          background-position: -200% 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .skel {
          animation: none;
        }
      }
    `,
  ],
})
export class ArcSkeletonComponent {
  readonly width = input<string>('100%');
  readonly height = input<string>('16px');
  readonly shape = input<'rect' | 'circle'>('rect');
}
