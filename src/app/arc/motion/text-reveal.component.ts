import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'arc-text-reveal',
  standalone: true,
  template: `
    <span class="reveal">
      @for (word of words(); track $index) {
        <span class="word" [style.animation-delay.ms]="$index * staggerMs()">{{ word }}</span>
      }
    </span>
  `,
  styles: [
    `
      :host { display: inline-block; }
      .reveal { display: inline-flex; flex-wrap: wrap; gap: 0.32em; }
      .word {
        display: inline-block;
        animation: arc-tr-in var(--duration-considered) var(--ease-enter) both;
      }
      @keyframes arc-tr-in {
        from { opacity: 0; transform: translateY(6px); filter: blur(2px); }
        to { opacity: 1; transform: translateY(0); filter: blur(0); }
      }
      @media (prefers-reduced-motion: reduce) {
        .word { animation: none; }
      }
    `,
  ],
})
export class ArcTextRevealComponent {
  readonly text = input.required<string>();
  readonly staggerMs = input<number>(45);

  readonly words = computed(() => this.text().trim().split(/\s+/).filter(Boolean));
}
