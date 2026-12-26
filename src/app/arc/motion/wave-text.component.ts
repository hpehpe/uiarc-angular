import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'arc-wave-text',
  standalone: true,
  template: `
    <span class="wave" [class.continuous]="continuous()" [attr.aria-label]="text()">
      @for (ch of chars(); track $index) {
        <span class="ch" [style.animation-delay.ms]="$index * 35" aria-hidden="true">{{ ch === ' ' ? '\u00A0' : ch }}</span>
      }
    </span>
  `,
  styles: [
    `
      :host { display: inline-block; }
      .wave { display: inline-flex; font-weight: 500; cursor: default; }
      .ch { display: inline-block; transition: transform var(--duration-spring) var(--ease-spring); }
      .wave:hover .ch,
      .wave.continuous .ch {
        animation: arc-wave 1.1s var(--ease-standard) infinite;
      }
      @keyframes arc-wave {
        0%, 100% { transform: translateY(0); }
        40% { transform: translateY(-4px); }
      }
      @media (prefers-reduced-motion: reduce) {
        .wave:hover .ch,
        .wave.continuous .ch { animation: none; }
      }
    `,
  ],
})
export class ArcWaveTextComponent {
  readonly text = input.required<string>();
  readonly continuous = input<boolean>(false);
  readonly chars = computed(() => [...this.text()]);
}
