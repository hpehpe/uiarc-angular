import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  OnDestroy,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'arc-slot-text',
  standalone: true,
  template: `
    <span class="slot-window">
      <span class="slot-item">{{ currentWord() }}</span>
    </span>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .slot-window {
        display: inline-flex;
        overflow: hidden;
        color: var(--accent);
        font-weight: 600;
      }
      .slot-item {
        animation: arc-slot-in var(--duration-spring) var(--ease-enter);
      }
      @keyframes arc-slot-in {
        from { transform: translateY(60%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
      @media (prefers-reduced-motion: reduce) {
        .slot-item { animation: none; }
      }
    `,
  ],
})
export class ArcSlotTextComponent implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  readonly words = input.required<ReadonlyArray<string>>();
  readonly intervalMs = input<number>(2400);

  readonly index = signal(0);
  private timer: ReturnType<typeof setInterval> | null = null;

  readonly currentWord = computed(() => {
    const list = this.words();
    if (!list.length) return '';
    return list[this.index() % list.length];
  });

  constructor() {
    effect(() => {
      const len = this.words().length;
      const ms = Math.max(800, this.intervalMs());
      this.clear();
      if (len > 1 && isPlatformBrowser(this.platformId)) {
        this.timer = setInterval(() => this.index.update((i) => (i + 1) % len), ms);
      }
    });
  }

  private clear(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  ngOnDestroy(): void {
    this.clear();
  }
}
