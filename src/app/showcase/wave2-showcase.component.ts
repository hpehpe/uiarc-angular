import { Component, inject, signal } from '@angular/core';
import {
  ArcAvatarComponent,
  ArcAvatarGroupComponent,
  ArcAvatarItem,
  ArcBadgeComponent,
  ArcBottomSheetComponent,
  ArcButtonComponent,
  ArcCalendarComponent,
  ArcCardComponent,
  ArcChipGroupComponent,
  ArcChipOption,
  ArcCommandItem,
  ArcCommandPaletteComponent,
  ArcContextMenuComponent,
  ArcDatePickerComponent,
  ArcDateRange,
  ArcDateRangePickerComponent,
  ArcFilterFacet,
  ArcFilterToolbarComponent,
  ArcFormFieldComponent,
  ArcHoverCardComponent,
  ArcInlineEditComponent,
  ArcMenuItem,
  ArcMultiSelectComponent,
  ArcNotificationCenterComponent,
  ArcNotificationItem,
  ArcOnboardingChecklistComponent,
  ArcOnboardingStep,
  ArcOtpInputComponent,
  ArcPhoneInputComponent,
  ArcRadioGroupComponent,
  ArcRadioOption,
  ArcScrollAreaComponent,
  ArcSelectOption,
  ArcTimePickerComponent,
  ArcTimelineComponent,
  ArcTimelineEvent,
  ArcToastService,
  ArcTreeNode,
  ArcTreeTableColumn,
  ArcTreeTableComponent,
  ArcTreeTableNode,
  ArcTreeViewComponent,
  ArcUsageMeterComponent,
  ArcUsageSegment,
  ArcUserMenuComponent,
} from '../arc';

@Component({
  selector: 'arc-wave2-showcase',
  standalone: true,
  imports: [
    ArcAvatarComponent,
    ArcAvatarGroupComponent,
    ArcBadgeComponent,
    ArcBottomSheetComponent,
    ArcButtonComponent,
    ArcCalendarComponent,
    ArcCardComponent,
    ArcChipGroupComponent,
    ArcCommandPaletteComponent,
    ArcContextMenuComponent,
    ArcDatePickerComponent,
    ArcDateRangePickerComponent,
    ArcFilterToolbarComponent,
    ArcFormFieldComponent,
    ArcHoverCardComponent,
    ArcInlineEditComponent,
    ArcMultiSelectComponent,
    ArcNotificationCenterComponent,
    ArcOnboardingChecklistComponent,
    ArcOtpInputComponent,
    ArcPhoneInputComponent,
    ArcRadioGroupComponent,
    ArcScrollAreaComponent,
    ArcTimePickerComponent,
    ArcTimelineComponent,
    ArcTreeTableComponent,
    ArcTreeViewComponent,
    ArcUsageMeterComponent,
    ArcUserMenuComponent,
  ],
  template: `
    <section class="section">
      <div class="section-head">
        <div class="head-badges">
          <arc-badge tone="orchid">Wave 2 · Operations &amp; Scheduling</arc-badge>
          <arc-badge tone="neutral">26 new components</arc-badge>
        </div>
        <h2 class="v2-title">Scheduling, Filtering, Identity &amp; Hierarchy</h2>
        <p class="v2-body muted">
          Date &amp; time pickers, ⌘K command palette, multi-select, OTP/phone inputs, user &amp; notification overlays, tree tables, timelines, usage meters, and onboarding checklists.
        </p>
      </div>

      <div class="grid-2">
        <arc-card title="Date &amp; Time Pickers" description="Calendar grid, ISO date picker, preset range picker, and shift time selector.">
          <div class="stack">
            <div class="grid-2-tight">
              <arc-date-picker label="Pay period start" [(value)]="payStart" />
              <arc-time-picker label="Shift check-in" [stepMinutes]="15" [(value)]="shiftTime" />
            </div>
            <arc-date-range-picker label="Statutory reporting range" [(range)]="reportRange" />
            <div class="cal-center">
              <arc-calendar [(value)]="payStart" />
            </div>
          </div>
        </arc-card>

        <arc-card title="Command, Filtering &amp; Specialized Inputs" description="Fuzzy ⌘K command palette, multi-select, chips, inline edit, OTP, phone, and radio group.">
          <div class="stack">
            <div class="row wrap">
              <arc-button variant="primary" size="sm" (clicked)="paletteOpen.set(true)">
                Open Command Palette (⌘K)
              </arc-button>
              <arc-inline-edit [(value)]="propertyName" (saved)="notify('Renamed to ' + $event, 'success')" />
            </div>

            <arc-filter-toolbar
              [facets]="filterFacets"
              [(query)]="filterQuery"
              [(selectedIds)]="selectedFacets"
              searchPlaceholder="Filter shifts or departments..."
            />

            <arc-multi-select
              label="Assigned jurisdictions"
              [options]="jurisdictionOpts"
              [(values)]="selectedJurisdictions"
            />

            <arc-form-field label="Shift tags" hint="Pick one or more shift differentials.">
              <arc-chip-group [options]="chipOpts" [(selected)]="selectedChips" />
            </arc-form-field>

            <div class="grid-2-tight">
              <arc-phone-input label="WhatsApp reminder number" [(value)]="phoneVal" />
              <arc-otp-input label="Kiosk PIN / OTP" [length]="4" [(value)]="otpCode" (completed)="notify('Code entered: ' + $event, 'info')" />
            </div>

            <arc-radio-group
              orientation="horizontal"
              [options]="otOptions"
              [(value)]="otPolicy"
              ariaLabel="Overtime approval policy"
            />
          </div>
        </arc-card>

        <arc-card title="Identity, Notifications &amp; Overlays" description="Avatars, stacked groups, user menu, notification feed, hover card, context menu, bottom sheet, and scroll area.">
          <div class="stack">
            <div class="row wrap space-between">
              <div class="row">
                <arc-avatar name="Elena Vance" status="online" size="md" />
                <arc-avatar-group [items]="teamMembers" [max]="4" size="sm" />
              </div>

              <div class="row">
                <arc-notification-center
                  [items]="notifications()"
                  (itemClick)="markOneRead($event)"
                  (markAllRead)="markAllRead()"
                />
                <arc-user-menu
                  name="Maria Morales"
                  email="maria&#64;coralbay.ky"
                  role="Controller"
                  [items]="userMenuItems"
                  (itemSelected)="notify('Menu: ' + $event.label, 'neutral')"
                />
              </div>
            </div>

            <div class="row wrap">
              <arc-hover-card>
                <arc-button arcHoverTrigger size="sm" variant="secondary">Hover profile card</arc-button>
                <div class="stack-tight">
                  <div class="row">
                    <arc-avatar name="Devon Brooks" status="online" size="sm" />
                    <div>
                      <div class="v2-label">Devon Brooks</div>
                      <div class="v2-caption muted">Front Office Manager · BVI</div>
                    </div>
                  </div>
                  <p class="v2-caption muted" style="margin: 0">
                    Responsible for weekly StaffLog approval &amp; PMS service-charge CSV uploads.
                  </p>
                </div>
              </arc-hover-card>

              <arc-button size="sm" variant="secondary" (clicked)="sheetOpen.set(true)">
                Open Bottom Sheet
              </arc-button>
            </div>

            <arc-context-menu [items]="ctxItems" (itemSelected)="notify('Context action: ' + $event.label, 'info')">
              <div class="ctx-target">
                Right-click anywhere in this box for the <strong>Context Menu</strong>
              </div>
            </arc-context-menu>

            <arc-scroll-area maxHeight="110px">
              <div class="scroll-demo">
                @for (line of auditLines; track line) {
                  <div class="scroll-row">{{ line }}</div>
                }
              </div>
            </arc-scroll-area>
          </div>
        </arc-card>

        <arc-card title="Operations: Usage Meter, Onboarding &amp; Timeline" description="Allowance tracking, interactive workspace setup checklist, and chronological audit feed.">
          <div class="stack">
            <arc-usage-meter
              label="Active payroll seats"
              [segments]="seatSegments"
              [limit]="250"
              unit="seats"
            />
            <arc-onboarding-checklist
              title="Launch CaribPay Workspace"
              [steps]="onboardingSteps"
              [(completedIds)]="completedSteps"
              (stepAction)="notify('Completed: ' + $event.title, 'success')"
            />
            <arc-timeline [events]="timelineEvents" />
          </div>
        </arc-card>
      </div>

      <div class="grid-2 spacer-top">
        <arc-card title="Tree View" description="Hierarchical department &amp; cost-center browser.">
          <arc-tree-view
            [nodes]="orgTree"
            [defaultExpandedIds]="['resort', 'fnb']"
            [(selectedId)]="selectedNodeId"
            (nodeSelected)="notify('Selected: ' + $event.label, 'neutral')"
          />
        </arc-card>

        <arc-tree-table
          title="Payroll Rollup by Department (Tree Table)"
          primaryColumnLabel="Department / Cost Center"
          [columns]="treeColumns"
          [nodes]="treeTableNodes"
          [defaultExpandedIds]="['ops']"
          (rowClick)="notify('Row: ' + $event.label, 'info')"
        />
      </div>
    </section>

    <arc-command-palette
      [(open)]="paletteOpen"
      [items]="commandItems"
      (selected)="notify('Executed: ' + $event.label, 'success')"
    />

    <arc-bottom-sheet
      [(open)]="sheetOpen"
      title="Approve Overtime Shift"
      description="Mobile-friendly bottom sheet for manager quick approvals."
    >
      <p class="v2-body" style="margin: 0">
        <strong>Devon Brooks</strong> logged <strong>1.5h</strong> overtime on Dec 24 (Holiday rate 2.0x).
      </p>
      <div arcSheetFooter>
        <arc-button size="sm" variant="secondary" (clicked)="sheetOpen.set(false)">Reject</arc-button>
        <arc-button size="sm" variant="primary" (clicked)="sheetOpen.set(false); notify('Overtime approved', 'success')">
          Approve OT
        </arc-button>
      </div>
    </arc-bottom-sheet>
  `,
  styles: [
    `
      .section {
        margin-top: 40px;
      }
      .section-head {
        margin-bottom: 16px;
      }
      .head-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 8px;
      }
      .section-head h2 {
        margin: 0 0 4px;
      }
      .section-head p {
        margin: 0;
      }
      .muted {
        color: var(--text-secondary);
      }
      .grid-2 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
        gap: 18px;
      }
      .grid-2-tight {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 12px;
      }
      .stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .stack-tight {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .wrap {
        flex-wrap: wrap;
      }
      .space-between {
        justify-content: space-between;
      }
      .spacer-top {
        margin-top: 18px;
      }
      .cal-center {
        display: flex;
        justify-content: center;
      }
      .ctx-target {
        padding: 16px;
        border: 1px dashed var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface-muted);
        color: var(--text-secondary);
        font-size: var(--text-sm);
        text-align: center;
        user-select: none;
      }
      .scroll-demo {
        padding: 6px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .scroll-row {
        font-size: var(--text-xs);
        color: var(--text-secondary);
        padding-bottom: 5px;
        border-bottom: 1px solid var(--border-subtle);
        font-variant-numeric: tabular-nums;
      }
      .scroll-row:last-child {
        border-bottom: 0;
        padding-bottom: 0;
      }
    `,
  ],
})
export class Wave2ShowcaseComponent {
  private readonly toast = inject(ArcToastService);

  readonly payStart = signal<string | null>('2026-12-01');
  readonly shiftTime = signal('08:00');
  readonly reportRange = signal<ArcDateRange>({ start: '2026-12-01', end: '2026-12-31' });

  readonly paletteOpen = signal(false);
  readonly sheetOpen = signal(false);
  readonly propertyName = signal('Coral Bay Resort & Marina');
  readonly filterQuery = signal('');
  readonly selectedFacets = signal<string[]>(['approved']);
  readonly selectedJurisdictions = signal<string[]>(['bvi', 'ky']);
  readonly selectedChips = signal<string[]>(['night', 'holiday']);
  readonly phoneVal = signal('+1-284 494 8821');
  readonly otpCode = signal('4821');
  readonly otPolicy = signal('manager');
  readonly selectedNodeId = signal<string | null>('kitchen');
  readonly completedSteps = signal<string[]>(['org']);

  readonly filterFacets: ReadonlyArray<ArcFilterFacet> = [
    { id: 'approved', label: 'Approved', count: 42 },
    { id: 'ot', label: 'Has Overtime', count: 6 },
    { id: 'unmatched', label: 'Unmatched HR', count: 1 },
  ];

  readonly jurisdictionOpts: ReadonlyArray<ArcSelectOption> = [
    { value: 'bvi', label: 'British Virgin Islands' },
    { value: 'ky', label: 'Cayman Islands' },
    { value: 'bs', label: 'Bahamas' },
    { value: 'tt', label: 'Trinidad & Tobago' },
  ];

  readonly chipOpts: ReadonlyArray<ArcChipOption> = [
    { value: 'night', label: 'Night Shift' },
    { value: 'holiday', label: 'Public Holiday' },
    { value: 'pool', label: 'Service Charge Pool' },
    { value: 'split', label: 'Split Shift' },
  ];

  readonly otOptions: ReadonlyArray<ArcRadioOption> = [
    { value: 'auto', label: 'Auto-approve' },
    { value: 'manager', label: 'Manager sign-off' },
    { value: 'strict', label: 'Block > 40h' },
  ];

  readonly teamMembers: ReadonlyArray<ArcAvatarItem> = [
    { name: 'Elena Vance' },
    { name: 'Devon Brooks' },
    { name: 'Sofia Lindqvist' },
    { name: 'Marcus Grant' },
    { name: 'Priya Nair' },
    { name: 'Liam Carter' },
  ];

  readonly userMenuItems: ReadonlyArray<ArcMenuItem> = [
    { id: 'profile', label: 'Account settings' },
    { id: 'billing', label: 'Billing & seats' },
    { id: 'api', label: 'StaffLog API bridge' },
    { id: 'signout', label: 'Sign out', danger: true },
  ];

  readonly ctxItems: ReadonlyArray<ArcMenuItem> = [
    { id: 'dup', label: 'Duplicate shift' },
    { id: 'approve', label: 'Approve overtime' },
    { id: 'void', label: 'Remove punch', danger: true },
  ];

  readonly notifications = signal<ArcNotificationItem[]>([
    {
      id: 'n1',
      title: 'PMS Service-Charge CSV uploaded',
      body: 'Front Desk uploaded Dec period pool ($42,300.00).',
      timestamp: '5m ago',
      tone: 'success',
      read: false,
    },
    {
      id: 'n2',
      title: '2 overtime shifts awaiting approval',
      body: 'Housekeeping exceeded 40h threshold for Dec 18–24.',
      timestamp: '1h ago',
      tone: 'warning',
      read: false,
    },
    {
      id: 'n3',
      title: 'Xero CoA sync completed',
      body: 'All 18 payroll liability accounts verified.',
      timestamp: 'Yesterday',
      tone: 'info',
      read: true,
    },
  ]);

  readonly auditLines = [
    '14:42 · Maria Morales approved December BVI pay run (#PR-2026-12)',
    '14:10 · StaffLog Bridge imported 42 shifts (0 unmatched)',
    '13:28 · Devon Brooks uploaded pms-service-charge-dec.csv',
    '11:05 · Automatic vacation accrual recalculated (+2.1 days)',
    '09:14 · Xero OAuth token refreshed cleanly',
  ];

  readonly seatSegments: ReadonlyArray<ArcUsageSegment> = [
    { id: 'ft', label: 'Full-time', value: 142 },
    { id: 'pt', label: 'Part-time', value: 38 },
    { id: 'seasonal', label: 'Seasonal', value: 34 },
  ];

  readonly onboardingSteps: ReadonlyArray<ArcOnboardingStep> = [
    { id: 'org', title: 'Configure legal entity & TIN', description: 'Add Employer TIN and Social Security numbers.' },
    { id: 'coa', title: 'Map Chart of Accounts to Xero', description: 'Link gross wages, employer NIS, and vacation accrual.', actionLabel: 'Connect Xero' },
    { id: 'bridge', title: 'Enable StaffLog Time Clock bridge', description: 'Auto-import approved shifts into monthly pay runs.', actionLabel: 'Generate API Key' },
  ];

  readonly timelineEvents: ReadonlyArray<ArcTimelineEvent> = [
    { id: 't1', title: 'Journal posted to Xero', timestamp: 'Dec 26 · 14:45', description: 'Balanced entry #JE-8841 ($84,210.00)', actor: 'Maria Morales', tone: 'success' },
    { id: 't2', title: 'Overtime exception approved', timestamp: 'Dec 26 · 13:12', description: '1.5h holiday rate approved for Devon Brooks', actor: 'General Manager', tone: 'warning' },
    { id: 't3', title: 'StaffLog attendance synced', timestamp: 'Dec 26 · 09:00', description: '186 employees matched', tone: 'info' },
  ];

  readonly orgTree: ReadonlyArray<ArcTreeNode> = [
    {
      id: 'resort',
      label: 'Coral Bay Resort',
      meta: '186 staff',
      children: [
        { id: 'rooms', label: 'Rooms & Housekeeping', meta: '64' },
        {
          id: 'fnb',
          label: 'Food & Beverage',
          meta: '78',
          children: [
            { id: 'kitchen', label: 'Main Kitchen', meta: '34' },
            { id: 'bar', label: 'Beach Bar & Pool', meta: '44' },
          ],
        },
        { id: 'admin', label: 'Admin & Accounting', meta: '14' },
      ],
    },
  ];

  readonly treeColumns: ReadonlyArray<ArcTreeTableColumn> = [
    { key: 'staff', label: 'Staff', numeric: true },
    { key: 'gross', label: 'Gross Pay', numeric: true },
    { key: 'pool', label: 'Service Pool', numeric: true },
  ];

  readonly treeTableNodes: ReadonlyArray<ArcTreeTableNode> = [
    {
      id: 'ops',
      label: 'Hospitality Operations',
      values: { staff: 142, gross: '$188,400', pool: '$38,100' },
      children: [
        { id: 'hk', label: 'Housekeeping', values: { staff: 64, gross: '$76,200', pool: '$14,800' } },
        { id: 'fb', label: 'Food & Beverage', values: { staff: 78, gross: '$112,200', pool: '$23,300' } },
      ],
    },
    {
      id: 'corp',
      label: 'Administration & Finance',
      values: { staff: 44, gross: '$60,520', pool: '$4,200' },
    },
  ];

  readonly commandItems: ReadonlyArray<ArcCommandItem> = [
    { id: 'new-run', label: 'Start New Pay Run', description: 'Create a draft payroll cycle', group: 'Payroll', shortcut: '⌘ N', keywords: ['create', 'salary'] },
    { id: 'sync-sl', label: 'Sync StaffLog Punches', description: 'Pull approved shifts & OT', group: 'Payroll', shortcut: '⌘ S', keywords: ['time', 'clock'] },
    { id: 'xero', label: 'Export Xero Journal', description: 'Post balanced debits & credits', group: 'Accounting', shortcut: '⌘ E', keywords: ['gl', 'ledger'] },
    { id: 'bvi', label: 'Download BVI Statutory PDFs', description: 'Payroll Tax + Social Security', group: 'Compliance', keywords: ['tax', 'nis'] },
  ];

  notify(title: string, tone: 'neutral' | 'info' | 'success' | 'warning' | 'danger'): void {
    this.toast.show({ title, tone });
  }

  markOneRead(item: ArcNotificationItem): void {
    this.notifications.update((list) =>
      list.map((n) => (n.id === item.id ? { ...n, read: true } : n)),
    );
    this.notify(item.title, item.tone ?? 'info');
  }

  markAllRead(): void {
    this.notifications.update((list) => list.map((n) => ({ ...n, read: true })));
  }
}
