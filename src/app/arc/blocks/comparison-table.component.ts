import { Component, input } from '@angular/core';

export interface ArcComparisonColumn {
  id: string;
  label: string;
  subtitle?: string;
  highlighted?: boolean;
}

export interface ArcComparisonRow {
  criterion: string;
  note?: string;
  values: Record<string, boolean | string>;
}

@Component({
  selector: 'arc-comparison-table',
  standalone: true,
  template: `
    <section class="shell">
      @if (title() || subtitle()) {
        <header class="head">
          @if (title()) {
            <h2 class="title">{{ title() }}</h2>
          }
          @if (subtitle()) {
            <p class="sub">{{ subtitle() }}</p>
          }
        </header>
      }

      <div class="scroll">
        <table class="tbl">
          <thead>
            <tr>
              <th class="crit-col">{{ criterionLabel() }}</th>
              @for (col of columns(); track col.id) {
                <th [class.hi]="col.highlighted">
                  <div class="col-label">{{ col.label }}</div>
                  @if (col.subtitle) {
                    <div class="col-sub">{{ col.subtitle }}</div>
                  }
                </th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of rows(); track row.criterion) {
              <tr>
                <td>
                  <div class="crit-name">{{ row.criterion }}</div>
                  @if (row.note) {
                    <div class="crit-note">{{ row.note }}</div>
                  }
                </td>
                @for (col of columns(); track col.id) {
                  <td class="val" [class.hi]="col.highlighted">
                    @if (row.values[col.id] === true) {
                      <span class="yes" aria-label="Supported">✓</span>
                    } @else if (row.values[col.id] === false) {
                      <span class="no" aria-label="Not supported">—</span>
                    } @else {
                      <span>{{ row.values[col.id] ?? '—' }}</span>
                    }
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .shell {
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        overflow: hidden;
        font-family: var(--font-body);
      }
      .head { padding: var(--space-5); border-bottom: 1px solid var(--border-subtle); }
      .title { margin: 0; font-size: var(--text-xl); font-weight: 500; color: var(--foreground); }
      .sub { margin: 4px 0 0; font-size: var(--text-sm); color: var(--text-secondary); }
      .scroll { overflow-x: auto; }
      .tbl { width: 100%; border-collapse: collapse; font-size: var(--text-sm); }
      thead th {
        padding: 14px var(--space-4);
        text-align: left;
        border-bottom: 1px solid var(--border);
        background: var(--surface-muted);
      }
      th.hi,
      td.hi { background: color-mix(in oklab, var(--accent) 5%, var(--surface)); }
      .crit-col { min-width: 220px; font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-muted); }
      .col-label { font-size: var(--text-sm); font-weight: 600; color: var(--foreground); }
      th.hi .col-label { color: var(--accent-strong); }
      .col-sub { font-size: 11px; font-weight: 400; color: var(--text-muted); margin-top: 2px; }
      tbody tr { border-bottom: 1px solid var(--border-subtle); }
      tbody tr:last-child { border-bottom: 0; }
      tbody td { padding: 12px var(--space-4); vertical-align: middle; }
      .crit-name { font-weight: 500; color: var(--foreground); }
      .crit-note { font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px; }
      .val { color: var(--text-secondary); }
      td.hi.val { color: var(--foreground); font-weight: 500; }
      .yes { color: var(--success); font-weight: 700; }
      .no { color: var(--text-muted); opacity: 0.6; }
    `,
  ],
})
export class ArcComparisonTableBlockComponent {
  readonly title = input<string | null>(null);
  readonly subtitle = input<string | null>(null);
  readonly criterionLabel = input<string>('Capability');
  readonly columns = input.required<ReadonlyArray<ArcComparisonColumn>>();
  readonly rows = input.required<ReadonlyArray<ArcComparisonRow>>();
}
