import { Component, inject, signal } from '@angular/core';
import {
  ArcAccordionComponent,
  ArcAccordionItem,
  ArcAlertComponent,
  ArcBadgeComponent,
  ArcBarChartComponent,
  ArcBarChartDatum,
  ArcBillingCycle,
  ArcBillingToggleComponent,
  ArcBreadcrumbComponent,
  ArcBreadcrumbItem,
  ArcButtonComponent,
  ArcCardComponent,
  ArcCheckboxComponent,
  ArcComboboxComponent,
  ArcConfirmMorphComponent,
  ArcCopyButtonComponent,
  ArcDialogComponent,
  ArcDonutChartComponent,
  ArcDonutDatum,
  ArcDrawerComponent,
  ArcDropdownMenuComponent,
  ArcEmptyStateComponent,
  ArcFileDropzoneComponent,
  ArcInputComponent,
  ArcMenuItem,
  ArcMetricCardComponent,
  ArcMoneyInputComponent,
  ArcNumberFieldComponent,
  ArcPaginationComponent,
  ArcPasswordFieldComponent,
  ArcPopoverComponent,
  ArcProgressComponent,
  ArcRadioCardOption,
  ArcRadioCardsComponent,
  ArcSearchFieldComponent,
  ArcSegmentedControlComponent,
  ArcSegmentOption,
  ArcSelectComponent,
  ArcSelectOption,
  ArcSkeletonComponent,
  ArcSliderComponent,
  ArcSortableDataTableComponent,
  ArcSparklineComponent,
  ArcStatusDotComponent,
  ArcStepItem,
  ArcStepperComponent,
  ArcSwitchComponent,
  ArcTabItem,
  ArcTableColumn,
  ArcTabsComponent,
  ArcTagInputComponent,
  ArcTextareaComponent,
  ArcThemeService,
  ArcThemeSwitchComponent,
  ArcToastService,
  ArcTooltipDirective,
} from '../arc';
import { Wave2ShowcaseComponent } from './wave2-showcase.component';
import { Wave3ShowcaseComponent } from './wave3-showcase.component';
import { Wave4ShowcaseComponent } from './wave4-showcase.component';
import { BlocksShowcaseComponent } from './blocks-showcase.component';

interface PayrollRunRow extends Record<string, unknown> {
  id: string;
  jurisdiction: string;
  period: string;
  employees: number;
  grossUsd: number;
  status: string;
}

@Component({
  selector: 'arc-showcase',
  standalone: true,
  imports: [
    ArcAccordionComponent,
    ArcAlertComponent,
    ArcBadgeComponent,
    ArcBarChartComponent,
    ArcBillingToggleComponent,
    ArcBreadcrumbComponent,
    ArcButtonComponent,
    ArcCardComponent,
    ArcCheckboxComponent,
    ArcComboboxComponent,
    ArcConfirmMorphComponent,
    ArcCopyButtonComponent,
    ArcDialogComponent,
    ArcDonutChartComponent,
    ArcDrawerComponent,
    ArcDropdownMenuComponent,
    ArcEmptyStateComponent,
    ArcFileDropzoneComponent,
    ArcInputComponent,
    ArcMetricCardComponent,
    ArcMoneyInputComponent,
    ArcNumberFieldComponent,
    ArcPaginationComponent,
    ArcPasswordFieldComponent,
    ArcPopoverComponent,
    ArcProgressComponent,
    ArcRadioCardsComponent,
    ArcSearchFieldComponent,
    ArcSegmentedControlComponent,
    ArcSelectComponent,
    ArcSkeletonComponent,
    ArcSliderComponent,
    ArcSortableDataTableComponent,
    ArcSparklineComponent,
    ArcStatusDotComponent,
    ArcStepperComponent,
    ArcSwitchComponent,
    ArcTabsComponent,
    ArcTagInputComponent,
    ArcTextareaComponent,
    ArcThemeSwitchComponent,
    ArcTooltipDirective,
    Wave2ShowcaseComponent,
    Wave3ShowcaseComponent,
    Wave4ShowcaseComponent,
    BlocksShowcaseComponent,
  ],
  template: `
    <div class="shell">
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand">
            <span class="brand-mark" aria-hidden="true"></span>
            <div>
              <span class="brand-name">Arc UI</span>
              <span class="brand-sub">Angular 22 · 122 Components + 7 Page Blocks</span>
            </div>
          </div>

          <div class="topbar-controls">
            <arc-segmented-control
              [options]="densityOptions"
              [value]="theme.density()"
              (valueChange)="setDensity($event)"
              ariaLabel="UI density"
            />
            <arc-theme-switch [showAccents]="true" />
          </div>
        </div>
      </header>

      <main class="container">
        <section class="hero">
          <div class="hero-badges">
            <arc-badge tone="info" [dot]="true">OKLCH Tokens</arc-badge>
            <arc-badge tone="success">Zero Runtime UI Deps</arc-badge>
            <arc-badge tone="violet">Angular 22 Signals + CVA</arc-badge>
          </div>
          <h1 class="v2-display hero-title">Crisp SaaS primitives, tuned for Angular.</h1>
          <p class="hero-lead">
            Faithful Angular 22 standalone port of Arc UI v2 (<code>kuratlielia/uiarc</code>) with light &amp; dark
            themes, 8 accent presets, comfortable density, and critically-damped CSS spring motion.
          </p>

          <div class="category-bar">
            <arc-tabs [tabs]="categoryTabs" [(activeId)]="activeCategory" />
          </div>
        </section>

        @if (showSection('actions')) {
          <section class="section">
            <div class="section-head">
              <h2 class="v2-title">Actions</h2>
              <p class="v2-body muted">Buttons, destructive confirm morph, clipboard copy, segmented controls, and menus.</p>
            </div>

            <div class="grid-2">
              <arc-card title="Buttons &amp; States" description="Primary, secondary, ghost, danger, sizes, and loading spinner.">
                <div class="row wrap">
                  <arc-button variant="primary" (clicked)="notify('Primary clicked', 'info')">Primary</arc-button>
                  <arc-button variant="secondary">Secondary</arc-button>
                  <arc-button variant="ghost">Ghost</arc-button>
                  <arc-button variant="danger">Danger</arc-button>
                  <arc-button variant="primary" [loading]="loadingDemo()" (clicked)="triggerLoading()">
                    {{ loadingDemo() ? 'Saving' : 'Save run' }}
                  </arc-button>
                  <arc-button variant="secondary" [disabled]="true">Disabled</arc-button>
                </div>
                <div class="row wrap spacer-top">
                  <arc-button size="sm" variant="secondary">Small</arc-button>
                  <arc-button size="md" variant="secondary">Medium</arc-button>
                  <arc-button size="lg" variant="secondary">Large</arc-button>
                </div>
              </arc-card>

              <arc-card title="Micro-Interactions" description="Copy feedback, 3-phase confirm morph with undo, dropdown, and segmented view.">
                <div class="row wrap">
                  <arc-copy-button value="npm i @arc/angular-tokens" label="Copy install" />
                  <arc-confirm-morph
                    label="Void pay run"
                    confirmLabel="Confirm void?"
                    doneLabel="Voided"
                    (confirmed)="notify('Pay run voided', 'warning')"
                    (undone)="notify('Void cancelled', 'info')"
                  />
                  <arc-dropdown-menu
                    triggerLabel="Export"
                    [items]="menuItems"
                    (itemSelected)="notify('Selected: ' + $event.label, 'neutral')"
                  />
                </div>
                <div class="spacer-top">
                  <arc-segmented-control
                    [options]="viewOptions"
                    [(value)]="selectedView"
                    ariaLabel="Layout view"
                  />
                </div>
              </arc-card>
            </div>
          </section>
        }

        @if (showSection('inputs')) {
          <section class="section">
            <div class="section-head">
              <h2 class="v2-title">Inputs &amp; Forms</h2>
              <p class="v2-body muted">15 form controls with two-way <code>model()</code> signals and <code>ControlValueAccessor</code> support.</p>
            </div>

            <div class="grid-2">
              <arc-card title="Text, Search &amp; Password" description="Validated text fields, password strength meter, and keyboard search.">
                <div class="stack">
                  <arc-input
                    label="Company legal name"
                    placeholder="Coral Bay Hospitality Ltd."
                    hint="Appears on statutory filings and payslips."
                    [clearable]="true"
                    [(value)]="companyName"
                  />
                  <arc-search-field
                    placeholder="Search employees or filings..."
                    shortcutHint="/"
                    [(value)]="searchQuery"
                    (submitted)="notify('Searched: ' + $event, 'info')"
                  />
                  <arc-password-field
                    label="Admin passphrase"
                    [(value)]="passwordVal"
                  />
                  <arc-textarea
                    label="Payroll journal memo"
                    placeholder="Optional note appended to GL export..."
                    [rows]="2"
                    [maxLength]="160"
                    [(value)]="memoText"
                  />
                </div>
              </arc-card>

              <arc-card title="Numeric, Money &amp; Selection" description="Integer minor-unit currency input, stepper, select, and searchable combobox.">
                <div class="stack">
                  <div class="grid-2-tight">
                    <arc-money-input
                      label="Monthly base salary"
                      currency="USD"
                      [hint]="'Minor units: ' + salaryMinorUnits()"
                      [(minorUnits)]="salaryMinorUnits"
                    />
                    <arc-number-field
                      label="FTE allocation"
                      unit="%"
                      [min]="10"
                      [max]="100"
                      [step]="5"
                      [(value)]="ftePercent"
                    />
                  </div>
                  <div class="grid-2-tight">
                    <arc-select
                      label="Jurisdiction"
                      [options]="jurisdictionOptions"
                      [(value)]="selectedJurisdiction"
                    />
                    <arc-combobox
                      label="GL ledger target"
                      [options]="ledgerOptions"
                      [(value)]="selectedLedger"
                    />
                  </div>
                  <arc-slider
                    label="Service charge pool share"
                    suffix="%"
                    [min]="0"
                    [max]="100"
                    [(value)]="poolShare"
                  />
                  <arc-tag-input
                    label="Cost centers"
                    [(tags)]="costCenters"
                  />
                </div>
              </arc-card>

              <arc-card title="Toggles, Radio Cards &amp; Billing" description="Checkboxes, switches, selectable plan cards, and animated billing cycle toggle.">
                <div class="stack">
                  <div class="row wrap">
                    <arc-switch label="Auto-post GL journal" [(checked)]="autoPost" />
                    <arc-checkbox
                      label="Include employer NIS accrual"
                      description="Adds employer statutory burden to vacation liability."
                      [(checked)]="includeNis"
                    />
                  </div>
                  <arc-radio-cards
                    [options]="planCards"
                    [(value)]="selectedPlan"
                    ariaLabel="Subscription plan"
                  />
                  <arc-billing-toggle
                    [(cycle)]="billingCycle"
                    [monthlyPrice]="49"
                    [yearlyMonthlyEquivalent]="39"
                    savingsLabel="Save 20%"
                  />
                </div>
              </arc-card>

              <arc-card title="File Dropzone" description="Drag-and-drop CSV/Excel/PDF uploader for time clocks and PMS exports.">
                <arc-file-dropzone
                  label="Drop StaffLog CSV or PMS service-charge export"
                  hint="CSV, XLSX, or PDF up to 10 MB"
                  accept=".csv,.xlsx,.pdf"
                  (filesSelected)="onFiles($event)"
                />
                @if (uploadedNames().length > 0) {
                  <div class="row wrap spacer-top">
                    @for (f of uploadedNames(); track f) {
                      <arc-badge tone="teal">{{ f }}</arc-badge>
                    }
                  </div>
                }
              </arc-card>
            </div>
          </section>
        }

        @if (showSection('disclosure')) {
          <section class="section">
            <div class="section-head">
              <h2 class="v2-title">Disclosure &amp; Navigation</h2>
              <p class="v2-body muted">Tabs, accordion, dialog, side drawer, popover, tooltip directive, breadcrumbs, and pagination.</p>
            </div>

            <div class="grid-2">
              <arc-card title="Overlays &amp; Tooltips" description="Modal dialog, slide-over drawer, popover, and directive tooltip.">
                <div class="row wrap">
                  <arc-button variant="primary" (clicked)="dialogOpen.set(true)">Open Dialog</arc-button>
                  <arc-button variant="secondary" (clicked)="drawerOpen.set(true)">Open Drawer</arc-button>
                  <arc-popover triggerLabel="Quick Info">
                    <div class="popover-demo">
                      <div class="v2-label">Next filing deadline</div>
                      <p class="v2-caption muted" style="margin: 4px 0 0">
                        BVI Payroll Tax &amp; NHI returns due on the 15th of next month.
                      </p>
                    </div>
                  </arc-popover>
                  <arc-button variant="ghost" arcTooltip="Exports balanced debits &amp; credits">
                    Hover for tooltip
                  </arc-button>
                </div>

                <div class="spacer-top stack">
                  <arc-breadcrumb
                    [items]="breadcrumbs"
                    (selected)="notify('Navigated to ' + $event.label, 'neutral')"
                  />
                  <arc-pagination [totalPages]="8" [(page)]="currentPage" />
                </div>
              </arc-card>

              <arc-card title="Accordion &amp; Tabs" description="Smooth single/multi-panel disclosure and underlined tabs.">
                <div class="stack">
                  <arc-tabs [tabs]="demoTabs" [(activeId)]="demoTabId" />
                  <p class="v2-body muted" style="margin: 0">
                    Active panel: <strong>{{ demoTabId() }}</strong>
                  </p>
                  <arc-accordion [items]="faqItems" />
                </div>
              </arc-card>
            </div>
          </section>
        }

        @if (showSection('feedback')) {
          <section class="section">
            <div class="section-head">
              <h2 class="v2-title">Feedback &amp; Progress</h2>
              <p class="v2-body muted">Inline alerts, toast stack service, progress bars, steppers, and loading skeletons.</p>
            </div>

            <div class="grid-2">
              <arc-card title="Alerts &amp; Toasts" description="Toned inline banners and floating toast notifications.">
                <div class="stack">
                  <arc-alert tone="info" title="StaffLog sync ready">
                    42 approved shifts matched active payroll employees with 0 overtime exceptions.
                  </arc-alert>
                  <arc-alert tone="success" title="Journal posted to Xero" [dismissible]="true">
                    Batch #PR-2026-12 balanced at $84,210.00.
                  </arc-alert>
                  <arc-alert tone="warning" title="2 employees missing NIS numbers">
                    Statutory PDF generation will flag incomplete rows before submission.
                  </arc-alert>
                  <div class="row wrap">
                    <arc-button size="sm" variant="secondary" (clicked)="notify('Saved draft pay run', 'success')">
                      Success toast
                    </arc-button>
                    <arc-button size="sm" variant="secondary" (clicked)="notify('Export queued in background', 'info')">
                      Info toast
                    </arc-button>
                    <arc-button size="sm" variant="danger" (clicked)="notify('API token expired', 'danger')">
                      Danger toast
                    </arc-button>
                  </div>
                </div>
              </arc-card>

              <arc-card title="Progress, Stepper &amp; Skeleton" description="Workflow progress indicators and shimmer placeholders.">
                <div class="stack">
                  <arc-progress label="Statutory readiness" [value]="progressVal()" tone="accent" />
                  <arc-progress label="Reconciled entries" [value]="100" tone="success" />
                  <div class="row">
                    <arc-button size="sm" variant="secondary" (clicked)="stepProgress(-15)">-15%</arc-button>
                    <arc-button size="sm" variant="secondary" (clicked)="stepProgress(15)">+15%</arc-button>
                  </div>
                  <arc-stepper [steps]="workflowSteps" [activeIndex]="activeStep()" />
                  <div class="row">
                    <arc-button size="sm" variant="ghost" (clicked)="advanceStep()">Next step</arc-button>
                  </div>
                  <div class="skeleton-demo">
                    <arc-skeleton width="36px" height="36px" shape="circle" />
                    <div class="stack-tight" style="flex: 1">
                      <arc-skeleton width="65%" height="12px" />
                      <arc-skeleton width="42%" height="10px" />
                    </div>
                  </div>
                </div>
              </arc-card>
            </div>
          </section>
        }

        @if (showSection('data')) {
          <section class="section">
            <div class="section-head">
              <h2 class="v2-title">Data &amp; Charts</h2>
              <p class="v2-body muted">Badges, status dots, metric KPIs, sparklines, sortable table, bar &amp; donut charts, and empty states.</p>
            </div>

            <div class="kpi-grid">
              <arc-metric-card
                label="Monthly Payroll Volume"
                value="$248,920"
                delta="+12.4%"
                caption="Across 4 jurisdictions"
                [sparkline]="[172, 185, 191, 204, 219, 232, 249]"
              />
              <arc-metric-card
                label="Active Employees"
                value="186"
                delta="+8"
                caption="14 on approved leave"
                [sparkline]="[150, 155, 160, 168, 174, 178, 186]"
              />
              <arc-metric-card
                label="Overtime Variance"
                value="-4.2%"
                delta="-4.2%"
                caption="Vs. prior 30-day average"
                [sparkline]="[22, 25, 21, 18, 19, 16, 14]"
              />
            </div>

            <div class="grid-2 spacer-top">
              <arc-bar-chart
                title="Gross Payroll by Month"
                subtitle="6-month total"
                unitPrefix="$"
                [data]="monthlyPayrollBars"
              />
              <arc-donut-chart
                title="Payroll Cost Allocation"
                unitPrefix="$"
                totalLabel="Total cost"
                [data]="costDonutData"
              />
            </div>

            <div class="spacer-top">
              <arc-sortable-data-table
                title="Recent Pay Runs"
                [columns]="tableColumns"
                [rows]="tableRows"
                initialSortKey="grossUsd"
                initialSortDir="desc"
                (rowClick)="notify('Opened ' + $event.period + ' (' + $event.jurisdiction + ')', 'info')"
              />
            </div>

            <div class="grid-2 spacer-top">
              <arc-card title="Badges, Status &amp; Sparkline" description="Semantic &amp; categorical OKLCH tones plus live presence indicators.">
                <div class="row wrap">
                  <arc-badge tone="neutral">Neutral</arc-badge>
                  <arc-badge tone="info" [dot]="true">Synced</arc-badge>
                  <arc-badge tone="success" [dot]="true">Approved</arc-badge>
                  <arc-badge tone="warning">Draft</arc-badge>
                  <arc-badge tone="danger">Overdue</arc-badge>
                  <arc-badge tone="teal" variant="outline">BVI</arc-badge>
                  <arc-badge tone="orchid" variant="outline">Cayman</arc-badge>
                  <arc-badge tone="amber" [removable]="true" (removed)="notify('Badge removed', 'neutral')">
                    Removable
                  </arc-badge>
                </div>
                <div class="row wrap spacer-top">
                  <arc-status-dot state="online" label="Xero Connected" />
                  <arc-status-dot state="degraded" label="Webhook Delayed" />
                  <arc-status-dot state="busy" label="Run Locked" />
                  <arc-status-dot state="offline" label="Kiosk Offline" />
                  <arc-sparkline [data]="[12, 19, 15, 28, 24, 35, 41]" />
                </div>
              </arc-card>

              <arc-empty-state
                title="No pending service-charge uploads"
                description="When PMS or POS managers upload their period CSVs, reconciliation cards appear here automatically."
                [compact]="true"
              >
                <arc-button size="sm" variant="primary" (clicked)="notify('Reminder email sent', 'success')">
                  Send upload reminder
                </arc-button>
                <arc-button size="sm" variant="secondary">View schedule</arc-button>
              </arc-empty-state>
            </div>
          </section>
        }

        @if (showSection('wave2')) {
          <arc-wave2-showcase />
        }

        @if (showSection('wave3')) {
          <arc-wave3-showcase />
        }

        @if (showSection('wave4')) {
          <arc-wave4-showcase />
        }

        @if (showSection('blocks')) {
          <arc-blocks-showcase />
        }
      </main>
    </div>

    <arc-dialog
      [(open)]="dialogOpen"
      title="Approve December Pay Run?"
      description="This locks 42 payslips and prepares the balanced journal entry for export."
    >
      <p class="v2-body" style="margin: 0">
        Gross total: <strong>$84,210.00</strong> · Employer statutory contributions: <strong>$6,315.75</strong>.
      </p>
      <div arcDialogFooter class="row" style="justify-content: flex-end; width: 100%">
        <arc-button variant="secondary" (clicked)="dialogOpen.set(false)">Cancel</arc-button>
        <arc-button
          variant="primary"
          (clicked)="dialogOpen.set(false); notify('Pay run approved', 'success')"
        >
          Approve &amp; Lock
        </arc-button>
      </div>
    </arc-dialog>

    <arc-drawer
      [(open)]="drawerOpen"
      title="Employee Statutory Details"
      description="BVI Payroll Tax &amp; Social Security overrides"
      side="right"
    >
      <div class="stack">
        <arc-badge tone="success" [dot]="true">Active · Full Time</arc-badge>
        <arc-input label="Employee TIN" value="BVI-482910" />
        <arc-input label="Social Security Number" value="SSB-0094821" />
        <arc-button variant="primary" (clicked)="drawerOpen.set(false); notify('Details updated', 'success')">
          Save changes
        </arc-button>
      </div>
    </arc-drawer>
  `,
  styles: [
    `
      .shell {
        min-height: 100vh;
        background: var(--background);
        color: var(--foreground);
      }
      .topbar {
        position: sticky;
        top: 0;
        z-index: 30;
        border-bottom: 1px solid var(--border);
        background: color-mix(in oklab, var(--surface) 88%, transparent);
        backdrop-filter: blur(12px);
      }
      .topbar-inner {
        max-width: 1180px;
        margin: 0 auto;
        padding: 12px 24px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .brand-mark {
        width: 26px;
        height: 26px;
        border-radius: 9px;
        background: var(--accent);
        box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.35);
      }
      .brand-name {
        display: block;
        font-family: var(--font-display);
        font-size: var(--text-base);
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      .brand-sub {
        display: block;
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
      .topbar-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
      }
      .container {
        max-width: 1180px;
        margin: 0 auto;
        padding: 36px 24px 80px;
      }
      .hero {
        margin-bottom: 32px;
      }
      .hero-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 14px;
      }
      .hero-title {
        margin: 0;
      }
      .hero-lead {
        margin: 12px 0 24px;
        max-width: 64ch;
        font-size: var(--text-base);
        line-height: 1.55;
        color: var(--text-secondary);
      }
      .hero-lead code {
        padding: 2px 6px;
        border-radius: 6px;
        background: var(--surface-muted);
        border: 1px solid var(--border);
        font-size: 0.9em;
      }
      .category-bar {
        margin-top: 8px;
      }
      .section {
        margin-top: 36px;
      }
      .section-head {
        margin-bottom: 16px;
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
      .kpi-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 16px;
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
      .spacer-top {
        margin-top: 16px;
      }
      .popover-demo {
        min-width: 220px;
      }
      .skeleton-demo {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: var(--radius-control);
        border: 1px solid var(--border);
        background: var(--surface-muted);
      }
    `,
  ],
})
export class ShowcaseComponent {
  readonly theme = inject(ArcThemeService);
  private readonly toast = inject(ArcToastService);

  readonly activeCategory = signal('all');
  readonly loadingDemo = signal(false);
  readonly selectedView = signal('table');

  readonly companyName = signal('Coral Bay Hospitality Ltd.');
  readonly searchQuery = signal('');
  readonly passwordVal = signal('ArcV2!StrongPass');
  readonly memoText = signal('December payroll + vacation accrual.');
  readonly salaryMinorUnits = signal(425000);
  readonly ftePercent = signal(100);
  readonly selectedJurisdiction = signal('bvi');
  readonly selectedLedger = signal('xero');
  readonly poolShare = signal(65);
  readonly costCenters = signal<string[]>(['Housekeeping', 'Food & Bev', 'Front Desk']);
  readonly autoPost = signal(true);
  readonly includeNis = signal(true);
  readonly selectedPlan = signal('pro');
  readonly billingCycle = signal<ArcBillingCycle>('yearly');
  readonly uploadedNames = signal<string[]>([]);

  readonly dialogOpen = signal(false);
  readonly drawerOpen = signal(false);
  readonly demoTabId = signal('overview');
  readonly currentPage = signal(2);
  readonly progressVal = signal(72);
  readonly activeStep = signal(1);

  readonly densityOptions: ReadonlyArray<ArcSegmentOption> = [
    { value: 'default', label: 'Compact' },
    { value: 'comfortable', label: 'Comfortable' },
  ];

  readonly categoryTabs: ReadonlyArray<ArcTabItem> = [
    { id: 'all', label: 'All (129)' },
    { id: 'actions', label: 'Actions (6)' },
    { id: 'inputs', label: 'Inputs (15)' },
    { id: 'disclosure', label: 'Disclosure (8)' },
    { id: 'feedback', label: 'Feedback (5)' },
    { id: 'data', label: 'Data & Charts (9)' },
    { id: 'wave2', label: 'Wave 2 Ops (26)' },
    { id: 'wave3', label: 'Wave 3 Viz & Rich (31)' },
    { id: 'wave4', label: 'Wave 4 Editorial & Media (22)' },
    { id: 'blocks', label: 'Page Blocks (7)' },
  ];

  readonly viewOptions: ReadonlyArray<ArcSegmentOption> = [
    { value: 'table', label: 'Table' },
    { value: 'cards', label: 'Cards' },
    { value: 'timeline', label: 'Timeline' },
  ];

  readonly menuItems: ReadonlyArray<ArcMenuItem> = [
    { id: 'csv', label: 'Export CSV' },
    { id: 'pdf', label: 'Statutory PDF Pack' },
    { id: 'xero', label: 'Sync to Xero' },
    { id: 'void', label: 'Delete Draft', danger: true },
  ];

  readonly jurisdictionOptions: ReadonlyArray<ArcSelectOption> = [
    { value: 'bvi', label: 'British Virgin Islands' },
    { value: 'ky', label: 'Cayman Islands' },
    { value: 'bs', label: 'Bahamas' },
    { value: 'tt', label: 'Trinidad & Tobago' },
  ];

  readonly ledgerOptions: ReadonlyArray<ArcSelectOption> = [
    { value: 'xero', label: 'Xero Accounting' },
    { value: 'qbo', label: 'QuickBooks Online' },
    { value: 'odoo', label: 'Odoo Accounting' },
    { value: 'csv', label: 'Manual CSV Export' },
  ];

  readonly planCards: ReadonlyArray<ArcRadioCardOption> = [
    { value: 'starter', title: 'Starter', description: 'Up to 15 employees · 1 jurisdiction', price: '$29/mo' },
    { value: 'pro', title: 'Growth', description: 'Unlimited runs · Xero & QBO sync', price: '$49/mo', badge: 'Popular' },
  ];

  readonly breadcrumbs: ReadonlyArray<ArcBreadcrumbItem> = [
    { label: 'Workspace' },
    { label: 'Payroll Runs' },
    { label: 'December 2026' },
  ];

  readonly demoTabs: ReadonlyArray<ArcTabItem> = [
    { id: 'overview', label: 'Overview' },
    { id: 'journals', label: 'Journals' },
    { id: 'filings', label: 'Filings' },
  ];

  readonly faqItems: ReadonlyArray<ArcAccordionItem> = [
    {
      id: 'tokens',
      title: 'How do the OKLCH themes work?',
      content: 'Every component reads CSS custom properties from foundation.css. Switching light/dark or any of the 8 accents updates the entire UI with zero JS re-renders.',
    },
    {
      id: 'cva',
      title: 'Do form components work with Angular Reactive Forms?',
      content: 'Yes — all value-bearing inputs implement ControlValueAccessor alongside two-way signal model() bindings.',
    },
  ];

  readonly workflowSteps: ReadonlyArray<ArcStepItem> = [
    { label: 'Import hours' },
    { label: 'Review gross' },
    { label: 'Approve & post' },
  ];

  readonly monthlyPayrollBars: ReadonlyArray<ArcBarChartDatum> = [
    { label: 'Jul', value: 198400, hint: '164 staff' },
    { label: 'Aug', value: 211200, hint: '171 staff' },
    { label: 'Sep', value: 205900, hint: '169 staff' },
    { label: 'Oct', value: 224800, hint: '176 staff' },
    { label: 'Nov', value: 236500, hint: '181 staff' },
    { label: 'Dec', value: 248920, hint: '186 staff' },
  ];

  readonly costDonutData: ReadonlyArray<ArcDonutDatum> = [
    { label: 'Base Salaries', value: 168400 },
    { label: 'Service Charge Pool', value: 42300 },
    { label: 'Employer Statutory', value: 24120 },
    { label: 'Overtime & Bonuses', value: 14100 },
  ];

  readonly tableColumns: ReadonlyArray<ArcTableColumn<PayrollRunRow>> = [
    { key: 'period', label: 'Period' },
    { key: 'jurisdiction', label: 'Jurisdiction' },
    { key: 'employees', label: 'Staff', numeric: true },
    {
      key: 'grossUsd',
      label: 'Gross Payroll',
      numeric: true,
      formatter: (v) => `$${Number(v).toLocaleString('en-US')}`,
    },
    { key: 'status', label: 'Status' },
  ];

  readonly tableRows: ReadonlyArray<PayrollRunRow> = [
    { id: 'pr-1', period: 'Dec 2026', jurisdiction: 'BVI', employees: 42, grossUsd: 84210, status: 'Approved' },
    { id: 'pr-2', period: 'Dec 2026', jurisdiction: 'Cayman Islands', employees: 68, grossUsd: 112450, status: 'Posted' },
    { id: 'pr-3', period: 'Nov 2026', jurisdiction: 'Bahamas', employees: 39, grossUsd: 69800, status: 'Posted' },
    { id: 'pr-4', period: 'Dec 2026', jurisdiction: 'Trinidad & Tobago', employees: 37, grossUsd: 52260, status: 'Draft' },
  ];

  showSection(section: string): boolean {
    const active = this.activeCategory();
    return active === 'all' || active === section;
  }

  setDensity(value: string): void {
    this.theme.setDensity(value === 'comfortable' ? 'comfortable' : 'default');
  }

  triggerLoading(): void {
    this.loadingDemo.set(true);
    setTimeout(() => {
      this.loadingDemo.set(false);
      this.notify('Pay run saved', 'success');
    }, 900);
  }

  notify(title: string, tone: 'neutral' | 'info' | 'success' | 'warning' | 'danger'): void {
    this.toast.show({ title, tone });
  }

  onFiles(files: File[]): void {
    this.uploadedNames.set(files.map((f) => f.name));
    this.notify(`Selected ${files.length} file(s)`, 'info');
  }

  stepProgress(delta: number): void {
    this.progressVal.update((v) => Math.max(0, Math.min(100, v + delta)));
  }

  advanceStep(): void {
    this.activeStep.update((i) => (i + 1) % this.workflowSteps.length);
  }
}
