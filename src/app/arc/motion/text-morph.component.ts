import { Component, input } from '@angular/core';

@Component({
  selector: 'arc-text-morph',
  standalone: true,
  template: `
    @for (entry of [text()]; track entry) {
      <span class="morph">{{ entry }}</span>
    }
  `,
  styles: [
    `
      :host { display: inline-block; }
      .morph {
        display: inline-block;
        animation: arc-tm-in var(--duration-standard) var(--ease-enter);
      }
      @keyframes arc-tm-in {
        from { opacity: 0; filter: blur(3px); transform: translateY(3px); }
        to { opacity: 1; filter: blur(0); transform: translateY(0); }
      }
      @media (prefers-reduced-motion: reduce) {
        .morph { animation: none; }
      }
    `,
  ],
})
export class ArcTextMorphComponent {
  readonly text = input.required<string>();
}
