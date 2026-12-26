import { Component, input, output } from '@angular/core';
import { ArcButtonComponent } from '../actions/button.component';
import {
  ArcAccordionComponent,
  type ArcAccordionItem,
} from '../disclosure/accordion.component';

@Component({
  selector: 'arc-faq-section',
  standalone: true,
  imports: [ArcAccordionComponent, ArcButtonComponent],
  template: `
    <section class="faq" [class.split]="layout() === 'split'">
      <div class="intro">
        @if (eyebrow()) {
          <span class="eyebrow">{{ eyebrow() }}</span>
        }
        <h2 class="title">{{ title() }}</h2>
        @if (description()) {
          <p class="desc">{{ description() }}</p>
        }
        @if (ctaLabel()) {
          <div class="cta-wrap">
            <arc-button size="sm" variant="secondary" (clicked)="ctaClick.emit()">
              {{ ctaLabel() }}
            </arc-button>
          </div>
        }
      </div>

      <div class="list">
        <arc-accordion [items]="items()" [multiple]="allowMultiple()" />
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .faq {
        display: grid;
        gap: var(--space-6);
        padding: var(--space-6);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        font-family: var(--font-body);
      }
      .faq.split {
        grid-template-columns: minmax(220px, 0.9fr) 1.4fr;
        align-items: start;
      }
      @media (max-width: 720px) {
        .faq.split { grid-template-columns: 1fr; }
      }
      .eyebrow {
        display: inline-block;
        margin-bottom: 6px;
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--accent);
      }
      .title {
        margin: 0;
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 500;
        letter-spacing: -0.02em;
        color: var(--foreground);
      }
      .desc {
        margin: 8px 0 0;
        font-size: var(--text-sm);
        line-height: 1.5;
        color: var(--text-secondary);
      }
      .cta-wrap { margin-top: 16px; }
    `,
  ],
})
export class ArcFaqSectionBlockComponent {
  readonly eyebrow = input<string | null>('FAQ');
  readonly title = input<string>('Frequently asked questions');
  readonly description = input<string | null>(null);
  readonly items = input.required<ReadonlyArray<ArcAccordionItem>>();
  readonly allowMultiple = input<boolean>(false);
  readonly layout = input<'stacked' | 'split'>('split');
  readonly ctaLabel = input<string | null>(null);

  readonly ctaClick = output<void>();
}
