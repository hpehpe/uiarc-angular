import { Component, input, output } from '@angular/core';
import { ArcButtonComponent } from '../actions/button.component';

export interface ArcPlanTier {
  id: string;
  name: string;
  price: string;
  cadence?: string;
  badge?: string;
  highlighted?: boolean;
  ctaLabel?: string;
}

export interface ArcPlanFeatureRow {
  feature: string;
  values: Record<string, string | boolean>;
}

@Component({
  selector: 'arc-plan-matrix',
  standalone: true,
  imports: [ArcButtonComponent],
  template: `
    <div class="matrix-shell">
      <div class="scroll">
        <table class="matrix">
          <thead>
            <tr>
              <th class="feat-col">Features</th>
              @for (tier of tiers(); track tier.id) {
                <th [class.hi]="tier.highlighted">
                  <div class="tier-head">
                    <div class="tier-top">
                      <span class="tier-name">{{ tier.name }}</span>
                      @if (tier.badge) {
                        <span class="tier-badge">{{ tier.badge }}</span>
                      }
                    </div>
                    <div class="tier-price">
                      {{ tier.price }}
                      @if (tier.cadence) {
                        <span class="cadence">{{ tier.cadence }}</span>
                      }
                    </div>
                    <arc-button
                      size="sm"
                      [variant]="tier.highlighted ? 'primary' : 'secondary'"
                      (clicked)="planSelected.emit(tier)"
                    >
                      {{ tier.ctaLabel ?? 'Choose ' + tier.name }}
                    </arc-button>
                  </div>
                </th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of rows(); track row.feature) {
              <tr>
                <td class="feat-name">{{ row.feature }}</td>
                @for (tier of tiers(); track tier.id) {
                  <td class="val-cell" [class.hi]="tier.highlighted">
                    @if (row.values[tier.id] === true) {
                      <span class="check" aria-label="Included">✓</span>
                    } @else if (row.values[tier.id] === false) {
                      <span class="dash" aria-label="Not included">—</span>
                    } @else {
                      <span>{{ row.values[tier.id] ?? '—' }}</span>
                    }
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .matrix-shell {
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        overflow: hidden;
        font-family: var(--font-body);
      }
      .scroll { overflow-x: auto; }
      .matrix { width: 100%; border-collapse: collapse; font-size: var(--text-sm); }
      thead th {
        padding: var(--space-4);
        text-align: left;
        vertical-align: bottom;
        border-bottom: 1px solid var(--border);
      }
      th.hi,
      td.hi { background: color-mix(in oklab, var(--accent) 4%, var(--surface)); }
      .feat-col { min-width: 180px; font-size: var(--text-xs); color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em; }
      .tier-head { display: flex; flex-direction: column; gap: 8px; }
      .tier-top { display: flex; align-items: center; gap: 6px; }
      .tier-name { font-size: var(--text-base); font-weight: 600; color: var(--foreground); }
      .tier-badge {
        padding: 2px 7px;
        border-radius: var(--radius-pill);
        background: var(--accent-subtle);
        color: var(--accent-strong);
        font-size: 11px;
        font-weight: 600;
      }
      .tier-price {
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 600;
        color: var(--foreground);
        font-variant-numeric: tabular-nums;
      }
      .cadence { font-size: var(--text-xs); font-weight: 400; color: var(--text-muted); }
      tbody tr { border-bottom: 1px solid var(--border-subtle); }
      tbody tr:last-child { border-bottom: 0; }
      tbody td { padding: 11px var(--space-4); }
      .feat-name { color: var(--text-secondary); font-weight: 500; }
      .val-cell { color: var(--foreground); font-variant-numeric: tabular-nums; }
      .check { color: var(--success); font-weight: 700; }
      .dash { color: var(--text-muted); }
    `,
  ],
})
export class ArcPlanMatrixComponent {
  readonly tiers = input.required<ReadonlyArray<ArcPlanTier>>();
  readonly rows = input.required<ReadonlyArray<ArcPlanFeatureRow>>();
  readonly planSelected = output<ArcPlanTier>();
}
