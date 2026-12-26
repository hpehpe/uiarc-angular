import { Component, computed, input, model } from '@angular/core';

@Component({
  selector: 'arc-ruler-slider',
  standalone: true,
  template: `
    <div class="ruler">
      <div class="head">
        @if (label()) {
          <span class="lbl">{{ label() }}</span>
        }
        <span class="val">{{ value() }}{{ unit() }}</span>
      </div>
      <div class="ticks" aria-hidden="true">
        @for (t of ticks(); track t.index) {
          <span class="tick" [class.major]="t.major" [class.active]="t.active"></span>
        }
      </div>
      <input
        type="range"
        class="range"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [value]="value()"
        [attr.aria-label]="label() || 'Ruler slider'"
        (input)="onInput($event)"
      />
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .ruler { font-family: var(--font-body); }
      .head { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: var(--text-xs); }
      .lbl { font-weight: 500; color: var(--foreground); }
      .val { font-weight: 600; color: var(--accent); font-variant-numeric: tabular-nums; }
      .ticks {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        height: 20px;
        padding: 0 2px;
        margin-bottom: 4px;
      }
      .tick { width: 1.5px; height: 8px; border-radius: 2px; background: var(--border-strong); }
      .tick.major { height: 16px; }
      .tick.active { background: var(--accent); }
      .range { width: 100%; accent-color: var(--accent); }
    `,
  ],
})
export class ArcRulerSliderComponent {
  readonly label = input<string>('');
  readonly unit = input<string>('');
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(5);
  readonly tickCount = input<number>(21);
  readonly value = model<number>(50);

  readonly ticks = computed(() => {
    const count = Math.max(5, this.tickCount());
    const frac = (this.value() - this.min()) / Math.max(0.0001, this.max() - this.min());
    const activeIdx = Math.round(frac * (count - 1));
    return Array.from({ length: count }, (_, index) => ({
      index,
      major: index % 5 === 0,
      active: index <= activeIdx,
    }));
  });

  onInput(event: Event): void {
    this.value.set(Number((event.target as HTMLInputElement).value));
  }
}
