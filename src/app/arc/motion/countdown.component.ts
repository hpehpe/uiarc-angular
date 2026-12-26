import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  OnDestroy,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

@Component({
  selector: 'arc-countdown',
  standalone: true,
  template: `
    <div class="cd" role="timer" [attr.aria-label]="label() || 'Countdown'">
      @for (part of parts(); track part.unit) {
        <div class="unit">
          <span class="num">{{ part.value }}</span>
          <span class="lbl">{{ part.unit }}</span>
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host { display: inline-block; }
      .cd {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: var(--font-body);
      }
      .unit {
        display: flex;
        flex-direction: column;
        align-items: center;
        min-width: 48px;
        padding: 7px 9px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
      }
      .num {
        font-family: var(--font-display);
        font-size: var(--text-xl);
        font-weight: 600;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
        color: var(--foreground);
      }
      .lbl {
        margin-top: 2px;
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcCountdownComponent implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  /** Target timestamp in ms or ISO string. */
  readonly target = input.required<string | number>();
  readonly label = input<string>('');
  readonly finished = output<void>();

  readonly remainingSec = signal(0);
  private timer: ReturnType<typeof setInterval> | null = null;
  private emittedDone = false;

  readonly parts = computed(() => {
    const s = Math.max(0, this.remainingSec());
    const days = Math.floor(s / 86400);
    const hours = Math.floor((s % 86400) / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return [
      { unit: 'days', value: pad(days) },
      { unit: 'hrs', value: pad(hours) },
      { unit: 'min', value: pad(mins) },
      { unit: 'sec', value: pad(secs) },
    ];
  });

  constructor() {
    effect(() => {
      const targetMs = typeof this.target() === 'number' ? Number(this.target()) : Date.parse(String(this.target()));
      this.emittedDone = false;
      this.tick(targetMs);
      this.clear();
      if (isPlatformBrowser(this.platformId)) {
        this.timer = setInterval(() => this.tick(targetMs), 1000);
      }
    });
  }

  private tick(targetMs: number): void {
    const diff = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    this.remainingSec.set(diff);
    if (diff === 0 && !this.emittedDone) {
      this.emittedDone = true;
      this.finished.emit();
    }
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
