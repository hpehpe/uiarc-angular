import { isPlatformBrowser } from '@angular/common';
import { Component, OnDestroy, PLATFORM_ID, computed, effect, inject, input, signal } from '@angular/core';

@Component({
  selector: 'arc-animated-counter',
  standalone: true,
  template: `<span class="counter">{{ formatted() }}</span>`,
  styles: [
    `
      :host { display: inline-block; }
      .counter {
        font-family: var(--font-display);
        font-variant-numeric: tabular-nums;
        font-weight: 600;
        color: inherit;
      }
    `,
  ],
})
export class ArcAnimatedCounterComponent implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  readonly value = input.required<number>();
  readonly durationMs = input<number>(480);
  readonly decimals = input<number>(0);
  readonly prefix = input<string>('');
  readonly suffix = input<string>('');

  readonly displayed = signal(0);
  private rafId: number | null = null;
  private initialized = false;

  readonly formatted = computed(
    () =>
      `${this.prefix()}${this.displayed().toLocaleString('en-US', {
        minimumFractionDigits: this.decimals(),
        maximumFractionDigits: this.decimals(),
      })}${this.suffix()}`,
  );

  constructor() {
    effect(() => {
      const target = this.value();
      if (!this.initialized || !isPlatformBrowser(this.platformId)) {
        this.initialized = true;
        this.displayed.set(target);
        return;
      }
      this.animateTo(target);
    });
  }

  private animateTo(target: number): void {
    this.cancelRaf();
    const from = this.displayed();
    const diff = target - from;
    const dur = Math.max(80, this.durationMs());
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      this.displayed.set(from + diff * eased);
      if (t < 1) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.displayed.set(target);
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(step);
  }

  private cancelRaf(): void {
    if (this.rafId !== null && isPlatformBrowser(this.platformId)) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  ngOnDestroy(): void {
    this.cancelRaf();
  }
}
