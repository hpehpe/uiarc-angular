import { Component, computed, input, model } from '@angular/core';

export type ArcBillingCycle = 'monthly' | 'yearly';

@Component({
  selector: 'arc-billing-toggle',
  standalone: true,
  template: `
    <div class="billing-wrap">
      <div class="toggle-track" role="radiogroup" aria-label="Billing interval">
        <span class="thumb" [class.yearly]="cycle() === 'yearly'" aria-hidden="true"></span>
        <button
          type="button"
          role="radio"
          class="opt"
          [class.active]="cycle() === 'monthly'"
          [attr.aria-checked]="cycle() === 'monthly'"
          (click)="cycle.set('monthly')"
        >
          Monthly
        </button>
        <button
          type="button"
          role="radio"
          class="opt"
          [class.active]="cycle() === 'yearly'"
          [attr.aria-checked]="cycle() === 'yearly'"
          (click)="cycle.set('yearly')"
        >
          <span>Yearly</span>
          @if (savingsLabel()) {
            <span class="v2-badge" data-tone="green">{{ savingsLabel() }}</span>
          }
        </button>
      </div>

      @if (monthlyPrice() !== null) {
        <div class="price-readout">
          <strong class="amount">{{ currencySymbol() }}{{ activePrice() }}</strong>
          <span class="period">{{ cycle() === 'yearly' ? '/mo billed yearly' : '/mo' }}</span>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .billing-wrap {
        display: inline-flex;
        align-items: center;
        gap: var(--space-4);
        flex-wrap: wrap;
      }
      .toggle-track {
        position: relative;
        display: inline-grid;
        grid-template-columns: 1fr 1fr;
        padding: 3px;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface-muted);
        isolation: isolate;
      }
      .thumb {
        position: absolute;
        z-index: 0;
        top: 3px;
        bottom: 3px;
        left: 3px;
        width: calc(50% - 3px);
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        transition: transform var(--duration-spring) var(--ease-spring);
      }
      .thumb.yearly {
        transform: translateX(100%);
      }
      .opt {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 32px;
        padding: 0 14px;
        border: 0;
        background: transparent;
        color: var(--text-secondary);
        font: inherit;
        font-size: var(--text-sm);
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
      }
      .opt.active {
        color: var(--foreground);
      }
      .price-readout {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
        font-variant-numeric: tabular-nums;
      }
      .amount {
        font-size: var(--text-2xl);
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      .period {
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcBillingToggleComponent {
  readonly cycle = model<ArcBillingCycle>('yearly');
  readonly monthlyPrice = input<number | null>(null);
  readonly yearlyMonthlyEquivalent = input<number | null>(null);
  readonly currencySymbol = input<string>('$');
  readonly savingsLabel = input<string>('2 mo free');

  readonly activePrice = computed(() => {
    const m = this.monthlyPrice();
    if (m === null) return '';
    if (this.cycle() === 'monthly') return m.toFixed(0);
    const y = this.yearlyMonthlyEquivalent() ?? Math.round((m * 10) / 12);
    return y.toFixed(0);
  });
}
