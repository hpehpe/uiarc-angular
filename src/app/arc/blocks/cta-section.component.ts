import { Component, input, output } from '@angular/core';
import { ArcButtonComponent } from '../actions/button.component';

@Component({
  selector: 'arc-cta-section',
  standalone: true,
  imports: [ArcButtonComponent],
  template: `
    <section class="cta" [class.centered]="align() === 'center'">
      <div class="copy">
        @if (eyebrow()) {
          <span class="eyebrow">{{ eyebrow() }}</span>
        }
        <h2 class="title">{{ title() }}</h2>
        @if (description()) {
          <p class="desc">{{ description() }}</p>
        }
      </div>

      <div class="actions">
        <arc-button variant="primary" size="lg" (clicked)="primaryClick.emit()">
          {{ primaryLabel() }}
        </arc-button>
        @if (secondaryLabel()) {
          <arc-button variant="secondary" size="lg" (clicked)="secondaryClick.emit()">
            {{ secondaryLabel() }}
          </arc-button>
        }
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .cta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-5);
        padding: var(--space-8);
        border: 1px solid var(--border);
        border-radius: var(--radius-surface);
        background: var(--arc-gradient-soft);
        font-family: var(--font-body);
      }
      .cta.centered {
        flex-direction: column;
        text-align: center;
        justify-content: center;
      }
      .copy { max-width: 56ch; }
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
        font-size: var(--text-3xl);
        font-weight: 500;
        letter-spacing: -0.025em;
        line-height: 1.15;
        color: var(--foreground);
      }
      .desc {
        margin: 8px 0 0;
        font-size: var(--text-sm);
        line-height: 1.5;
        color: var(--text-secondary);
      }
      .actions { display: flex; flex-wrap: wrap; gap: 10px; }
    `,
  ],
})
export class ArcCtaSectionBlockComponent {
  readonly eyebrow = input<string | null>(null);
  readonly title = input.required<string>();
  readonly description = input<string | null>(null);
  readonly primaryLabel = input<string>('Get started');
  readonly secondaryLabel = input<string | null>(null);
  readonly align = input<'split' | 'center'>('split');

  readonly primaryClick = output<void>();
  readonly secondaryClick = output<void>();
}
