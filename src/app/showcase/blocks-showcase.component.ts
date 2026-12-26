import { Component, inject } from '@angular/core';
import {
  ArcAccordionItem,
  ArcBadgeComponent,
  ArcBreadcrumbItem,
  ArcButtonComponent,
  ArcComparisonColumn,
  ArcComparisonRow,
  ArcComparisonTableBlockComponent,
  ArcContactDetail,
  ArcContactSectionBlockComponent,
  ArcCtaSectionBlockComponent,
  ArcFaqSectionBlockComponent,
  ArcFooterColumn,
  ArcFooterLink,
  ArcPageHeaderBlockComponent,
  ArcSiteFooterBlockComponent,
  ArcStatBandItem,
  ArcStatsBandBlockComponent,
  ArcStatusDotComponent,
  ArcToastService,
} from '../arc';

@Component({
  selector: 'arc-blocks-showcase',
  standalone: true,
  imports: [
    ArcBadgeComponent,
    ArcButtonComponent,
    ArcComparisonTableBlockComponent,
    ArcContactSectionBlockComponent,
    ArcCtaSectionBlockComponent,
    ArcFaqSectionBlockComponent,
    ArcPageHeaderBlockComponent,
    ArcSiteFooterBlockComponent,
    ArcStatsBandBlockComponent,
    ArcStatusDotComponent,
  ],
  template: `
    <section class="section">
      <div class="section-head">
        <div class="head-badges">
          <arc-badge tone="teal">Page Blocks</arc-badge>
          <arc-badge tone="neutral">7 high-reuse SaaS &amp; suite blocks</arc-badge>
        </div>
        <h2 class="v2-title">Product Suite Page &amp; Landing Blocks</h2>
        <p class="v2-body muted">
          Ready-to-drop composite sections for CaribPay, StaffLog, and future hospitality modules.
        </p>
      </div>

      <div class="stack">
        <div class="frame">
          <arc-page-header
            title="December 2026 Pay Run"
            description="Review gross wages, approved StaffLog overtime, and statutory deductions before posting to Xero."
            [breadcrumbs]="crumbs"
            (breadcrumbSelected)="notify('Navigated to ' + $event.label, 'neutral')"
          >
            <arc-badge arcPageBadge tone="warning" [dot]="true">Draft</arc-badge>
            <ng-container arcPageActions>
              <arc-button size="sm" variant="secondary" (clicked)="notify('Exported preview CSV', 'info')">Export CSV</arc-button>
              <arc-button size="sm" variant="primary" (clicked)="notify('Pay run approved', 'success')">Approve &amp; Lock</arc-button>
            </ng-container>
          </arc-page-header>
        </div>

        <arc-stats-band
          heading="Caribbean Hospitality &amp; Payroll Proof"
          [items]="statsItems"
          surface="soft"
        />

        <arc-comparison-table
          title="CaribPay vs. Spreadsheets &amp; Generic Payroll"
          subtitle="Built specifically for Caribbean statutory filings, hospitality service pools, and ledger integration."
          [columns]="compCols"
          [rows]="compRows"
        />

        <arc-faq-section
          title="Common questions from accountants"
          description="Everything about statutory compliance, Xero/QuickBooks journals, and StaffLog sync."
          [items]="faqItems"
          ctaLabel="Read the handbook"
          (ctaClick)="notify('Opened handbook', 'info')"
        />

        <arc-cta-section
          eyebrow="Multi-module suite"
          title="Run payroll &amp; time tracking without spreadsheet glue."
          description="Connect StaffLog shifts, upload PMS service-charge pools, and post balanced journals in minutes."
          primaryLabel="Start free trial"
          secondaryLabel="Book a 15-min demo"
          (primaryClick)="notify('Started free trial flow', 'success')"
          (secondaryClick)="notify('Opened demo scheduler', 'info')"
        />

        <arc-contact-section
          title="Questions about your jurisdiction?"
          description="Tell us which Caribbean islands and accounting ledger you run — we reply within one business day."
          [details]="contactDetails"
          (submitted)="notify('Contact form received from ' + $event.name, 'success')"
        />

        <arc-site-footer
          brand="CaribPay Suite"
          tagline="Local Caribbean payroll, time tracking, and hospitality operations built to feed your accounting ledger cleanly."
          [columns]="footerCols"
          [legalLinks]="legalLinks"
          copyright="© 2026 CaribPay Suite. All rights reserved."
          (linkClick)="notify('Footer link: ' + $event.label, 'neutral')"
        >
          <arc-status-dot arcFooterBrand state="online" label="All systems operational" />
        </arc-site-footer>
      </div>
    </section>
  `,
  styles: [
    `
      .section { margin-top: 40px; }
      .section-head { margin-bottom: 18px; }
      .head-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
      .section-head h2 { margin: 0 0 4px; }
      .section-head p { margin: 0; }
      .muted { color: var(--text-secondary); }
      .stack { display: flex; flex-direction: column; gap: 22px; }
      .frame {
        padding: var(--space-5);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
      }
    `,
  ],
})
export class BlocksShowcaseComponent {
  private readonly toast = inject(ArcToastService);

  readonly crumbs: ReadonlyArray<ArcBreadcrumbItem> = [
    { label: 'Workspace' },
    { label: 'Pay Runs' },
    { label: 'Dec 2026' },
  ];

  readonly statsItems: ReadonlyArray<ArcStatBandItem> = [
    { label: 'Jurisdictions', value: '4+', detail: 'BVI, Cayman, Bahamas, T&T' },
    { label: 'GL Reconciliation', value: '100%', detail: 'Balanced debits & credits' },
    { label: 'Setup Time', value: '< 15m', detail: 'CoA auto-mapping included' },
    { label: 'UI Bundle', value: '0 deps', detail: 'Pure Angular 22 standalone' },
  ];

  readonly compCols: ReadonlyArray<ArcComparisonColumn> = [
    { id: 'caribpay', label: 'CaribPay + StaffLog', subtitle: 'Purpose-built', highlighted: true },
    { id: 'generic', label: 'Global Payroll SaaS', subtitle: 'US/EU focused' },
    { id: 'excel', label: 'Manual Excel', subtitle: 'Status quo' },
  ];

  readonly compRows: ReadonlyArray<ArcComparisonRow> = [
    { criterion: 'Local Caribbean statutory PDFs', note: 'Automatic multi-page overflow', values: { caribpay: true, generic: false, excel: 'Manual' } },
    { criterion: 'Direct Xero / QBO / Odoo journals', note: 'Includes employer NIS & vacation accrual', values: { caribpay: true, generic: 'Partial', excel: false } },
    { criterion: 'Hospitality service-charge pool import', values: { caribpay: true, generic: false, excel: 'Fragile' } },
    { criterion: 'Zero-GPS kiosk & web time clock sync', values: { caribpay: true, generic: 'Add-on', excel: false } },
  ];

  readonly faqItems: ReadonlyArray<ArcAccordionItem> = [
    { id: 'q1', title: 'Do we need to replace our accounting software?', content: 'No — CaribPay feeds balanced journal entries straight into Xero, QuickBooks Online, or Odoo.' },
    { id: 'q2', title: 'How does StaffLog handle overtime approvals?', content: 'Overtime above contracted hours is flagged for manager approval before syncing into a draft pay run.' },
    { id: 'q3', title: 'Can hotel managers upload CSVs without seeing salaries?', content: 'Yes — scoped upload links let department heads drop PMS or POS exports without viewing payroll data.' },
  ];

  readonly contactDetails: ReadonlyArray<ArcContactDetail> = [
    { label: 'Email', value: 'hello@caribpay.net' },
    { label: 'Response SLA', value: 'Under 24 hours (Mon–Fri)' },
    { label: 'Supported Ledgers', value: 'Xero · QuickBooks Online · Odoo' },
  ];

  readonly footerCols: ReadonlyArray<ArcFooterColumn> = [
    {
      heading: 'Products',
      links: [{ label: 'CaribPay Payroll' }, { label: 'StaffLog Time Clock' }, { label: 'For Accountants' }],
    },
    {
      heading: 'Integrations',
      links: [{ label: 'Xero' }, { label: 'QuickBooks Online' }, { label: 'Odoo Accounting' }],
    },
    {
      heading: 'Resources',
      links: [{ label: 'Handbook' }, { label: 'Pricing' }, { label: 'Security' }],
    },
  ];

  readonly legalLinks: ReadonlyArray<ArcFooterLink> = [
    { label: 'Privacy' },
    { label: 'Terms' },
    { label: 'Status' },
  ];

  notify(title: string, tone: 'neutral' | 'info' | 'success' | 'warning' | 'danger'): void {
    this.toast.show({ title, tone });
  }
}
