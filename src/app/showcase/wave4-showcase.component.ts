import { Component, inject, signal } from '@angular/core';
import {
  ArcAnimatedCounterComponent,
  ArcAnnouncementBarComponent,
  ArcBadgeComponent,
  ArcButtonComponent,
  ArcCardComponent,
  ArcCardStackComponent,
  ArcCarouselComponent,
  ArcCarouselSlide,
  ArcChatMessage,
  ArcChatThreadComponent,
  ArcCodeBlockComponent,
  ArcCookieConsentComponent,
  ArcCountdownComponent,
  ArcIconMorphComponent,
  ArcImageCompareComponent,
  ArcInViewTitleComponent,
  ArcJsonViewerComponent,
  ArcMentionCandidate,
  ArcMentionInputComponent,
  ArcPlanFeatureRow,
  ArcPlanMatrixComponent,
  ArcPlanTier,
  ArcReactionItem,
  ArcReactionsComponent,
  ArcRichTextEditorComponent,
  ArcSignaturePadComponent,
  ArcSlotTextComponent,
  ArcStackCard,
  ArcTextMorphComponent,
  ArcTextRevealComponent,
  ArcTextShimmerComponent,
  ArcToastService,
  ArcWaveTextComponent,
} from '../arc';

@Component({
  selector: 'arc-wave4-showcase',
  standalone: true,
  imports: [
    ArcAnimatedCounterComponent,
    ArcAnnouncementBarComponent,
    ArcBadgeComponent,
    ArcButtonComponent,
    ArcCardComponent,
    ArcCardStackComponent,
    ArcCarouselComponent,
    ArcChatThreadComponent,
    ArcCodeBlockComponent,
    ArcCookieConsentComponent,
    ArcCountdownComponent,
    ArcIconMorphComponent,
    ArcImageCompareComponent,
    ArcInViewTitleComponent,
    ArcJsonViewerComponent,
    ArcMentionInputComponent,
    ArcPlanMatrixComponent,
    ArcReactionsComponent,
    ArcRichTextEditorComponent,
    ArcSignaturePadComponent,
    ArcSlotTextComponent,
    ArcTextMorphComponent,
    ArcTextRevealComponent,
    ArcTextShimmerComponent,
    ArcWaveTextComponent,
  ],
  template: `
    <section class="section">
      <div class="section-head">
        <div class="head-badges">
          <arc-badge tone="amber">Wave 4 · Editorial, Chat &amp; Media</arc-badge>
          <arc-badge tone="success">100% Component Parity (122 / 123)</arc-badge>
        </div>
        <arc-in-view-title text="Motion Typography, Collaboration, Signature &amp; Pricing" />
        <p class="v2-body muted" style="margin-top: 6px">
          Animated counters, countdowns, icon &amp; text morphs, chat threads, &#64;mentions, signature pad, code/JSON viewers, card stack, carousel, image compare, and pricing matrix.
        </p>
      </div>

      <div class="stack">
        <arc-announcement-bar
          badge="New"
          message="CaribPay now syncs approved StaffLog shifts directly into BVI &amp; Cayman pay runs."
          ctaLabel="View guide"
          (ctaClicked)="notify('Opened integration guide', 'info')"
        />
      </div>

      <div class="grid-2 spacer-top">
        <arc-card title="Motion Typography &amp; Icon Morph" description="Spring counter, live deadline countdown, slot cycling, morphing text, reveal, shimmer, and wave.">
          <div class="stack">
            <div class="row wrap space-between">
              <div class="counter-box">
                <arc-animated-counter [value]="counterVal()" prefix="$" [decimals]="2" />
              </div>
              <arc-button size="sm" variant="secondary" (clicked)="bumpCounter()">+$1,250</arc-button>
            </div>

            <arc-countdown [target]="deadlineMs" label="Filing deadline" />

            <div class="row wrap">
              <arc-icon-morph pair="menu-close" [(toggled)]="morphMenu" />
              <arc-icon-morph pair="play-pause" [(toggled)]="morphPlay" />
              <arc-icon-morph pair="plus-check" [(toggled)]="morphCheck" />
              <arc-button size="sm" variant="ghost" (clicked)="cycleMorphWord()">
                Status: <arc-text-morph [text]="morphWord()" />
              </arc-button>
            </div>

            <div class="v2-body">
              Built for <arc-slot-text [words]="['Caribbean Payroll', 'Boutique Resorts', 'Accounting Firms']" />
            </div>

            <div class="v2-body">
              <arc-text-reveal text="Zero runtime UI dependencies with native OKLCH tokens." />
            </div>

            <div class="row wrap">
              <arc-text-shimmer text="Reconciling 186 statutory filings..." />
              <arc-wave-text text="Hover to wave" />
            </div>
          </div>
        </arc-card>

        <arc-card title="Chat, Mentions &amp; Reactions" description="Message thread with live composer, @mention autocomplete, and toggleable reactions.">
          <div class="stack">
            <arc-chat-thread
              [messages]="messages()"
              placeholder="Reply to accounting..."
              (messageSent)="addMessage($event)"
            />
            <arc-reactions [(items)]="reactions" />
            <arc-mention-input
              label="Internal approval note"
              [candidates]="mentionPeople"
              [(value)]="mentionNote"
            />
          </div>
        </arc-card>

        <arc-card title="Rich Text Editor &amp; Signature Pad" description="Toolbar editor with live preview plus canvas signature capture for employee sign-offs.">
          <div class="stack">
            <arc-rich-text-editor label="Payslip release memo" [rows]="3" [(value)]="richNote" />
            <arc-signature-pad
              label="Manager sign-off"
              (signed)="notify('Signature captured (' + $event.length + ' chars PNG)', 'success')"
              (cleared)="notify('Signature cleared', 'neutral')"
            />
          </div>
        </arc-card>

        <arc-card title="Code Block &amp; JSON Inspector" description="Copyable syntax block and collapsible type-colored JSON payload viewer.">
          <div class="stack">
            <arc-code-block filename="journal.ts" language="ts" [code]="sampleCode" />
            <arc-json-viewer title="StaffLog Bridge Payload" [data]="sampleJson" />
          </div>
        </arc-card>

        <arc-card title="Card Stack, Carousel &amp; Image Compare" description="Layered card deck, slide carousel, and interactive before/after comparison curtain.">
          <div class="stack">
            <arc-card-stack [cards]="stackCards" />
            <arc-carousel [slides]="carouselSlides" />
            <arc-image-compare beforeLabel="Excel Manual" afterLabel="CaribPay Automated" [(position)]="comparePos">
              <div arcCompareBefore class="cmp-pane cmp-before">
                <strong>Before: Manual Spreadsheets</strong>
                <span>Export PMS → Excel → Re-type into payroll</span>
              </div>
              <div arcCompareAfter class="cmp-pane cmp-after">
                <strong>After: 1-Click Reconciliation</strong>
                <span>Auto-mapped service pool + balanced GL journal</span>
              </div>
            </arc-image-compare>
          </div>
        </arc-card>

        <arc-card title="Cookie Consent Banner" description="Essential-only, Accept all, or granular preference switches.">
          <arc-cookie-consent (saved)="notify('Preferences saved (analytics=' + $event.analytics + ')', 'info')" />
        </arc-card>
      </div>

      <div class="spacer-top">
        <arc-plan-matrix
          [tiers]="planTiers"
          [rows]="planRows"
          (planSelected)="notify('Selected ' + $event.name + ' plan', 'success')"
        />
      </div>
    </section>
  `,
  styles: [
    `
      .section { margin-top: 40px; }
      .section-head { margin-bottom: 16px; }
      .head-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
      .muted { color: var(--text-secondary); }
      .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 18px; }
      .stack { display: flex; flex-direction: column; gap: 14px; }
      .row { display: flex; align-items: center; gap: 10px; }
      .wrap { flex-wrap: wrap; }
      .space-between { justify-content: space-between; }
      .spacer-top { margin-top: 18px; }
      .counter-box { font-size: var(--text-3xl); color: var(--foreground); }
      .cmp-pane {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        text-align: center;
        padding: 20px;
        font-family: var(--font-body);
        font-size: var(--text-xs);
      }
      .cmp-before { background: var(--surface-muted); color: var(--text-secondary); }
      .cmp-after { background: var(--arc-gradient-soft); color: var(--foreground); }
    `,
  ],
})
export class Wave4ShowcaseComponent {
  private readonly toast = inject(ArcToastService);

  readonly counterVal = signal(84210);
  readonly deadlineMs = Date.now() + 4 * 86400 * 1000 + 6 * 3600 * 1000;
  readonly morphMenu = signal(false);
  readonly morphPlay = signal(false);
  readonly morphCheck = signal(true);
  private readonly morphWords = ['Draft', 'In Review', 'Approved', 'Posted'];
  private readonly morphIdx = signal(0);
  readonly morphWord = signal(this.morphWords[0]);

  readonly messages = signal<ArcChatMessage[]>([
    { id: 'm1', sender: 'Devon Brooks', body: 'Uploaded the December service-charge CSV from Opera.', timestamp: '14:12' },
    { id: 'm2', sender: 'Maria Morales', body: 'Matched all 42 staff — posting journal to Xero now.', timestamp: '14:18', mine: true },
  ]);

  readonly reactions = signal<ArcReactionItem[]>([
    { emoji: '✅', count: 3, reacted: true },
    { emoji: '🙌', count: 2 },
  ]);

  readonly mentionPeople: ReadonlyArray<ArcMentionCandidate> = [
    { id: '1', handle: 'maria', name: 'Maria Morales', role: 'Controller' },
    { id: '2', handle: 'devon', name: 'Devon Brooks', role: 'Front Office' },
    { id: '3', handle: 'sofia', name: 'Sofia Lindqvist', role: 'HR Lead' },
  ];
  readonly mentionNote = signal('Please double check overtime with @devon before locking.');
  readonly richNote = signal('## December Payroll\n- Employer NIS accrual included\n- Holiday OT approved');
  readonly comparePos = signal(50);

  readonly sampleCode = `import { ArcButtonComponent, ArcMoneyInputComponent } from './arc';\n\nconst netMinorUnits = 425_000; // $4,250.00`;
  readonly sampleJson: Record<string, unknown> = {
    jurisdiction: 'BVI',
    employeesSynced: 42,
    overtimeApproved: true,
    unmatchedIds: [],
    netTotalUsd: 84210.5,
  };

  readonly stackCards: ReadonlyArray<ArcStackCard> = [
    { id: 's1', title: 'BVI Payroll Tax', subtitle: 'Class 2 Employer', badge: 'Ready', body: 'Automatic split between employer 8% and employee 6% above threshold.' },
    { id: 's2', title: 'Service Charge Pool', subtitle: 'Hospitality Mode', badge: 'Automated', body: 'Distributes pooled gratuities across eligible shifts with audit trail.' },
    { id: 's3', title: 'Direct GL Journals', subtitle: 'Xero · QBO · Odoo', badge: 'Balanced', body: 'Posts vacation accruals including employer statutory burden.' },
  ];

  readonly carouselSlides: ReadonlyArray<ArcCarouselSlide> = [
    { id: 'c1', eyebrow: 'Step 1', title: 'Clock-in via StaffLog', description: 'Zero-GPS kiosk PIN or personal web clock-in with manager OT approvals.' },
    { id: 'c2', eyebrow: 'Step 2', title: 'Reconcile in CaribPay', description: 'Statutory returns, multi-page PDF forms, and service-charge pools in one run.' },
    { id: 'c3', eyebrow: 'Step 3', title: 'Post to your Ledger', description: 'One-click balanced journal entries into Xero, QuickBooks Online, or Odoo.' },
  ];

  readonly planTiers: ReadonlyArray<ArcPlanTier> = [
    { id: 'starter', name: 'Starter', price: '$29', cadence: '/mo', ctaLabel: 'Start Free' },
    { id: 'growth', name: 'Growth', price: '$49', cadence: '/mo', badge: 'Popular', highlighted: true, ctaLabel: 'Choose Growth' },
    { id: 'firm', name: 'Accounting Firm', price: '$149', cadence: '/mo', ctaLabel: 'Contact Sales' },
  ];

  readonly planRows: ReadonlyArray<ArcPlanFeatureRow> = [
    { feature: 'Employees included', values: { starter: 'Up to 15', growth: 'Up to 75', firm: 'Unlimited' } },
    { feature: 'Statutory PDF Packs', values: { starter: true, growth: true, firm: true } },
    { feature: 'StaffLog Time Clock Bridge', values: { starter: false, growth: true, firm: true } },
    { feature: 'Multi-Client Accountant Portal', values: { starter: false, growth: false, firm: true } },
  ];

  bumpCounter(): void {
    this.counterVal.update((v) => v + 1250);
  }

  cycleMorphWord(): void {
    const next = (this.morphIdx() + 1) % this.morphWords.length;
    this.morphIdx.set(next);
    this.morphWord.set(this.morphWords[next]);
  }

  addMessage(body: string): void {
    this.messages.update((list) => [
      ...list,
      { id: `m-${Date.now()}`, sender: 'You', body, timestamp: 'Just now', mine: true },
    ]);
  }

  notify(title: string, tone: 'neutral' | 'info' | 'success' | 'warning' | 'danger'): void {
    this.toast.show({ title, tone });
  }
}
