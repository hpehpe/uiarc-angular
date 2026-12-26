import { Component, computed, input, model, signal } from '@angular/core';

@Component({
  selector: 'arc-elastic-slider',
  standalone: true,
  template: `
    <div class="es">
      <div class="head">
        @if (label()) {
          <span class="lbl">{{ label() }}</span>
        }
        <span class="val">{{ value() }}{{ suffix() }}</span>
      </div>
      <div class="track-wrap" [class.stretch-min]="stretch() === 'min'" [class.stretch-max]="stretch() === 'max'">
        <div class="fill" [style.width.%]="percent()"></div>
        <input
          type="range"
          class="native"
          [min]="min()"
          [max]="max()"
          [step]="step()"
          [value]="value()"
          (input)="onInput($event)"
          (pointerup)="stretch.set(null)"
        />
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .es { font-family: var(--font-body); }
      .head { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: var(--text-xs); }
      .lbl { font-weight: 500; color: var(--foreground); }
      .val { color: var(--text-secondary); font-variant-numeric: tabular-nums; }
      .track-wrap {
        position: relative;
        height: 12px;
        border-radius: var(--radius-pill);
        background: var(--control-track);
        transition: transform var(--duration-spring) var(--ease-spring);
      }
      .track-wrap.stretch-min { transform: translateX(-3px) scaleX(1.03); }
      .track-wrap.stretch-max { transform: translateX(3px) scaleX(1.03); }
      .fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: var(--radius-pill);
        background: var(--control-fill);
        pointer-events: none;
      }
      .native {
        position: relative;
        width: 100%;
        height: 12px;
        margin: 0;
        opacity: 0;
        cursor: ew-resize;
      }
    `,
  ],
})
export class ArcElasticSliderComponent {
  readonly label = input<string>('');
  readonly suffix = input<string>('');
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly value = model<number>(50);

  readonly stretch = signal<'min' | 'max' | null>(null);

  readonly percent = computed(() => {
    const span = Math.max(0.0001, this.max() - this.min());
    return Math.max(0, Math.min(100, ((this.value() - this.min()) / span) * 100));
  });

  onInput(event: Event): void {
    const n = Number((event.target as HTMLInputElement).value);
    this.value.set(n);
    if (n <= this.min()) this.stretch.set('min');
    else if (n >= this.max()) this.stretch.set('max');
    else this.stretch.set(null);
  }
}
