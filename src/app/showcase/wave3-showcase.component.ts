import { Component, inject, signal } from '@angular/core';
import {
  ArcActionButtonComponent,
  ArcActionState,
  ArcActionSwapComponent,
  ArcActivityHeatmapComponent,
  ArcBadgeComponent,
  ArcBrushChartComponent,
  ArcBrushPoint,
  ArcBrushWindow,
  ArcButtonComponent,
  ArcButtonGroupComponent,
  ArcCardComponent,
  ArcColorPickerComponent,
  ArcElasticSliderComponent,
  ArcExpandableCardComponent,
  ArcExpandableTextComponent,
  ArcExpandingSearchComponent,
  ArcFloatingButtonGroupComponent,
  ArcGaugeComponent,
  ArcHeatmapDay,
  ArcHoldToConfirmComponent,
  ArcKbdComponent,
  ArcLineChartComponent,
  ArcLineSeries,
  ArcMenuItem,
  ArcMorphSelectComponent,
  ArcNumericRange,
  ArcRangeHistogramSliderComponent,
  ArcRatingComponent,
  ArcReorderItem,
  ArcReorderableListComponent,
  ArcResizablePanelsComponent,
  ArcRidgelineComponent,
  ArcRidgelineRow,
  ArcRulerSliderComponent,
  ArcScrubInputComponent,
  ArcSelectOption,
  ArcShortcutRecorderComponent,
  ArcSlopeChartComponent,
  ArcSlopeItem,
  ArcSplitButtonComponent,
  ArcStreamSeries,
  ArcStreamgraphComponent,
  ArcSwipeAction,
  ArcSwipeActionsComponent,
  ArcToastService,
  ArcToggleGroupComponent,
  ArcToggleOption,
  ArcTreemapComponent,
  ArcTreemapItem,
  ArcWaffleChartComponent,
  ArcWaffleSegment,
} from '../arc';

@Component({
  selector: 'arc-wave3-showcase',
  standalone: true,
  imports: [
    ArcActionButtonComponent,
    ArcActionSwapComponent,
    ArcActivityHeatmapComponent,
    ArcBadgeComponent,
    ArcBrushChartComponent,
    ArcButtonComponent,
    ArcButtonGroupComponent,
    ArcCardComponent,
    ArcColorPickerComponent,
    ArcElasticSliderComponent,
    ArcExpandableCardComponent,
    ArcExpandableTextComponent,
    ArcExpandingSearchComponent,
    ArcFloatingButtonGroupComponent,
    ArcGaugeComponent,
    ArcHoldToConfirmComponent,
    ArcKbdComponent,
    ArcLineChartComponent,
    ArcMorphSelectComponent,
    ArcRangeHistogramSliderComponent,
    ArcRatingComponent,
    ArcReorderableListComponent,
    ArcResizablePanelsComponent,
    ArcRidgelineComponent,
    ArcRulerSliderComponent,
    ArcScrubInputComponent,
    ArcShortcutRecorderComponent,
    ArcSlopeChartComponent,
    ArcSplitButtonComponent,
    ArcStreamgraphComponent,
    ArcSwipeActionsComponent,
    ArcToggleGroupComponent,
    ArcTreemapComponent,
    ArcWaffleChartComponent,
  ],
  template: `
    <section class="section">
      <div class="section-head">
        <div class="head-badges">
          <arc-badge tone="sky">Wave 3 · Data Viz &amp; Rich Controls</arc-badge>
          <arc-badge tone="neutral">31 new components · 100 total</arc-badge>
        </div>
        <h2 class="v2-title">Advanced Charts, Tactile Sliders &amp; Workspace Layout</h2>
        <p class="v2-body muted">
          Line, brush, heatmap, gauge, ridgeline, slope, streamgraph, treemap, and waffle charts paired with hold-to-confirm, split buttons, precision sliders, resizable panes, and reorderable lists.
        </p>
      </div>

      <div class="grid-2">
        <arc-line-chart
          title="Revenue vs. Payroll Spend"
          unitPrefix="$"
          [labels]="['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']"
          [series]="lineSeries"
        />
        <arc-brush-chart
          title="Daily Room Bookings (Brush Window)"
          unitPrefix="$"
          [data]="brushData"
          [(window)]="brushWindow"
        />
        <arc-activity-heatmap title="Staff Attendance Intensity (28 days)" [days]="heatmapDays" [columns]="14" />
        <arc-slope-chart
          title="Direct Booking Share Shift"
          beforeLabel="2025"
          afterLabel="2026"
          unit="%"
          [items]="slopeItems"
        />
        <arc-ridgeline title="Check-in Hour Distributions" [rows]="ridgelineRows" />
        <arc-streamgraph title="Channel Mix Over 6 Months" [series]="streamSeries" />
        <arc-treemap title="Department Labor Allocation" unitPrefix="$" [items]="treemapItems" />
        <arc-waffle-chart title="Contract Types (100% Grid)" [segments]="waffleSegments" />
      </div>

      <div class="grid-2 spacer-top">
        <arc-card title="Gauge &amp; Rich Action Controls" description="Async action button, action swap, hold-to-confirm, split button, toggle group, and floating bulk bar.">
          <div class="stack">
            <div class="row wrap">
              <arc-gauge label="Occupancy" [value]="78" unit="%" />
              <div class="stack-tight">
                <div class="row wrap">
                  <arc-action-button
                    label="Post Journal"
                    pendingLabel="Posting..."
                    doneLabel="Posted"
                    [state]="actionState()"
                    (triggered)="runAsyncAction()"
                  />
                  <arc-action-swap inactiveLabel="Watch run" activeLabel="Watching" [(active)]="watching" />
                  <arc-hold-to-confirm
                    label="Hold to close year"
                    doneLabel="Year closed"
                    (confirmed)="notify('Fiscal year closed', 'warning')"
                  />
                </div>
                <div class="row wrap">
                  <arc-split-button
                    label="Export PDF"
                    [items]="splitItems"
                    (primaryClick)="notify('Exported PDF', 'info')"
                    (itemSelected)="notify('Selected: ' + $event.label, 'neutral')"
                  />
                  <arc-morph-select [options]="morphOpts" [(value)]="morphVal" />
                  <arc-toggle-group [options]="toggleOpts" [(selected)]="toggleVal" />
                </div>
              </div>
            </div>

            <div class="row wrap">
              <arc-button-group>
                <arc-button size="sm" variant="ghost">Day</arc-button>
                <arc-button size="sm" variant="ghost">Week</arc-button>
                <arc-button size="sm" variant="ghost">Month</arc-button>
              </arc-button-group>

              <arc-floating-button-group [count]="3" (dismissed)="notify('Selection cleared', 'neutral')">
                <arc-button size="sm" variant="primary" (clicked)="notify('Approved 3 rows', 'success')">Approve</arc-button>
                <arc-button size="sm" variant="ghost">Export</arc-button>
              </arc-floating-button-group>
            </div>
          </div>
        </arc-card>

        <arc-card title="Precision Sliders, Color &amp; Rating" description="Elastic slider, histogram range, ruler ticks, drag scrubber, swatch picker, and star rating.">
          <div class="stack">
            <arc-elastic-slider label="Overtime cap" suffix="h" [min]="0" [max]="20" [(value)]="elasticVal" />
            <arc-range-histogram-slider
              label="Room rate band"
              unitPrefix="$"
              [bins]="[4, 9, 14, 22, 18, 12, 7, 5, 3, 2]"
              [min]="100"
              [max]="600"
              [step]="10"
              [(range)]="rateRange"
            />
            <arc-ruler-slider label="Tip pool weight" unit="%" [min]="0" [max]="100" [step]="5" [(value)]="rulerVal" />
            <div class="row wrap">
              <arc-scrub-input label="Margin" suffix="%" [(value)]="scrubVal" />
              <arc-rating [(value)]="ratingVal" />
            </div>
            <arc-color-picker label="Department color" [(value)]="brandHex" />
          </div>
        </arc-card>

        <arc-card title="Layout, Reorder &amp; Swipe" description="Resizable split panels, drag/keyboard reorderable list, and swipe-to-reveal row.">
          <div class="stack">
            <arc-resizable-panels height="110px" [(ratio)]="paneRatio">
              <div arcPaneStart>
                <div class="v2-label">Left Pane ({{ paneRatio() }}%)</div>
                <p class="v2-caption muted" style="margin: 4px 0 0">Drag the divider or use arrow keys.</p>
              </div>
              <div arcPaneEnd>
                <div class="v2-label">Right Pane ({{ 100 - paneRatio() }}%)</div>
                <p class="v2-caption muted" style="margin: 4px 0 0">Live split workspace container.</p>
              </div>
            </arc-resizable-panels>

            <arc-reorderable-list [(items)]="priorityItems" />

            <arc-swipe-actions
              [actions]="swipeActs"
              (actionTriggered)="notify('Swipe action: ' + $event.label, 'info')"
            >
              <div>
                <div class="v2-label">Room 204 · Early Check-in</div>
                <div class="v2-caption muted">Swipe left or click Actions to reveal controls</div>
              </div>
            </arc-swipe-actions>
          </div>
        </arc-card>

        <arc-card title="Expandable Surfaces &amp; Keyboard Tools" description="Expandable card, line-clamped text, expanding search, kbd keycaps, and shortcut recorder.">
          <div class="stack">
            <arc-expandable-card title="Statutory Breakdown" subtitle="Employer + Employee liabilities">
              <p class="v2-caption muted" style="margin: 0">
                BVI Payroll Tax Class 2 (8% employer, 6% employee above $10,000 threshold) plus Social Security &amp; NHI caps.
              </p>
            </arc-expandable-card>

            <arc-expandable-text
              [lines]="2"
              text="CaribPay reconciles PMS service-charge exports, StaffLog approved shifts, and local statutory deductions before posting balanced journal entries directly to Xero, QuickBooks Online, or Odoo."
            />

            <div class="row wrap">
              <arc-expanding-search placeholder="Quick filter..." [(value)]="quickSearch" />
              <arc-kbd keys="⌘ Shift P" />
              <arc-shortcut-recorder label="Quick approve" [(shortcut)]="recordedShortcut" />
            </div>
          </div>
        </arc-card>
      </div>
    </section>
  `,
  styles: [
    `
      .section { margin-top: 40px; }
      .section-head { margin-bottom: 16px; }
      .head-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
      .section-head h2 { margin: 0 0 4px; }
      .section-head p { margin: 0; }
      .muted { color: var(--text-secondary); }
      .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 18px; }
      .stack { display: flex; flex-direction: column; gap: 14px; }
      .stack-tight { display: flex; flex-direction: column; gap: 8px; flex: 1; }
      .row { display: flex; align-items: center; gap: 10px; }
      .wrap { flex-wrap: wrap; }
      .spacer-top { margin-top: 18px; }
    `,
  ],
})
export class Wave3ShowcaseComponent {
  private readonly toast = inject(ArcToastService);

  readonly actionState = signal<ArcActionState>('idle');
  readonly watching = signal(false);
  readonly morphVal = signal('monthly');
  readonly toggleVal = signal<string[]>(['gross']);
  readonly elasticVal = signal(12);
  readonly rateRange = signal<ArcNumericRange>({ min: 180, max: 420 });
  readonly rulerVal = signal(60);
  readonly scrubVal = signal(24);
  readonly ratingVal = signal(4);
  readonly brandHex = signal('#2563eb');
  readonly paneRatio = signal(44);
  readonly quickSearch = signal('');
  readonly recordedShortcut = signal('⌘ K');

  readonly brushWindow = signal<ArcBrushWindow>({ start: 2, end: 7 });

  readonly lineSeries: ReadonlyArray<ArcLineSeries> = [
    { id: 'rev', label: 'Revenue', values: [310, 345, 330, 390, 420, 465] },
    { id: 'pay', label: 'Payroll', values: [198, 211, 206, 225, 236, 249] },
  ];

  readonly brushData: ReadonlyArray<ArcBrushPoint> = [
    { label: 'Dec 1', value: 4200 },
    { label: 'Dec 4', value: 5100 },
    { label: 'Dec 7', value: 6400 },
    { label: 'Dec 10', value: 5900 },
    { label: 'Dec 13', value: 7800 },
    { label: 'Dec 16', value: 8400 },
    { label: 'Dec 19', value: 9600 },
    { label: 'Dec 22', value: 11200 },
    { label: 'Dec 25', value: 12400 },
  ];

  readonly heatmapDays: ReadonlyArray<ArcHeatmapDay> = Array.from({ length: 28 }, (_, i) => ({
    date: `2026-12-${String(i + 1).padStart(2, '0')}`,
    count: (i * 7 + 3) % 16,
  }));

  readonly slopeItems: ReadonlyArray<ArcSlopeItem> = [
    { label: 'Direct Web', before: 24, after: 41 },
    { label: 'Booking.com', before: 52, after: 39 },
    { label: 'Expedia', before: 24, after: 20 },
  ];

  readonly ridgelineRows: ReadonlyArray<ArcRidgelineRow> = [
    { label: 'Housekeeping', values: [2, 14, 28, 19, 8, 4, 2] },
    { label: 'Front Desk', values: [4, 10, 16, 24, 22, 12, 5] },
    { label: 'Bar & Dining', values: [1, 3, 7, 15, 29, 31, 14] },
  ];

  readonly streamSeries: ReadonlyArray<ArcStreamSeries> = [
    { label: 'Direct', values: [22, 26, 30, 35, 39, 44] },
    { label: 'OTA', values: [48, 46, 44, 41, 38, 35] },
    { label: 'Corporate', values: [15, 18, 19, 21, 20, 22] },
  ];

  readonly treemapItems: ReadonlyArray<ArcTreemapItem> = [
    { label: 'Food & Bev', value: 112200 },
    { label: 'Housekeeping', value: 76200 },
    { label: 'Admin', value: 41800 },
    { label: 'Maintenance', value: 18720 },
  ];

  readonly waffleSegments: ReadonlyArray<ArcWaffleSegment> = [
    { label: 'Full-Time', value: 68 },
    { label: 'Part-Time', value: 20 },
    { label: 'Seasonal', value: 12 },
  ];

  readonly splitItems: ReadonlyArray<ArcMenuItem> = [
    { id: 'csv', label: 'Export CSV' },
    { id: 'xero', label: 'Post to Xero' },
    { id: 'email', label: 'Email Accountant' },
  ];

  readonly morphOpts: ReadonlyArray<ArcSelectOption> = [
    { value: 'weekly', label: 'Weekly' },
    { value: 'biweekly', label: 'Bi-weekly' },
    { value: 'monthly', label: 'Monthly' },
  ];

  readonly toggleOpts: ReadonlyArray<ArcToggleOption> = [
    { value: 'gross', label: 'Gross' },
    { value: 'net', label: 'Net' },
    { value: 'tax', label: 'Tax' },
  ];

  readonly priorityItems = signal<ArcReorderItem[]>([
    { id: '1', label: '1. Import StaffLog approved shifts', meta: 'Auto' },
    { id: '2', label: '2. Reconcile PMS service-charge CSV', meta: 'Manager' },
    { id: '3', label: '3. Post balanced GL journal', meta: 'Accountant' },
  ]);

  readonly swipeActs: ReadonlyArray<ArcSwipeAction> = [
    { id: 'confirm', label: 'Confirm', tone: 'accent' },
    { id: 'cancel', label: 'Cancel', tone: 'danger' },
  ];

  runAsyncAction(): void {
    this.actionState.set('pending');
    setTimeout(() => {
      this.actionState.set('done');
      this.notify('Journal posted cleanly', 'success');
      setTimeout(() => this.actionState.set('idle'), 1800);
    }, 650);
  }

  notify(title: string, tone: 'neutral' | 'info' | 'success' | 'warning' | 'danger'): void {
    this.toast.show({ title, tone });
  }
}
