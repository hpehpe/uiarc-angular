import { Component, input } from '@angular/core';

@Component({
  selector: 'arc-card',
  standalone: true,
  template: `
    <section
      class="arc-card"
      [class.hoverable]="hoverable()"
      [class.padded]="padded()"
      [class.muted]="surface() === 'muted'"
    >
      @if (title() || description()) {
        <header class="card-header">
          <div class="header-copy">
            @if (title()) {
              <h3 class="card-title">{{ title() }}</h3>
            }
            @if (description()) {
              <p class="card-desc">{{ description() }}</p>
            }
          </div>
          <div class="header-actions">
            <ng-content select="[arcCardAction]" />
          </div>
        </header>
      }
      <div class="card-body">
        <ng-content />
      </div>
      <div class="card-footer">
        <ng-content select="[arcCardFooter]" />
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .arc-card {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        transition: border-color var(--duration-fast) var(--ease-standard),
          box-shadow var(--duration-fast) var(--ease-standard),
          transform var(--duration-fast) var(--ease-standard);
      }
      .arc-card.muted {
        background: var(--surface-muted);
        box-shadow: none;
      }
      .arc-card.padded {
        padding: var(--space-5);
      }
      .arc-card.hoverable:hover {
        border-color: var(--border-strong);
        box-shadow: var(--shadow-raised);
        transform: translateY(-1px);
      }
      .card-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--space-3);
      }
      .header-copy {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .card-title {
        margin: 0;
        font-family: var(--font-body);
        font-size: var(--text-lg);
        font-weight: 500;
        line-height: 1.3;
        letter-spacing: -0.01em;
        color: var(--foreground);
      }
      .card-desc {
        margin: 0;
        font-family: var(--font-body);
        font-size: var(--text-sm);
        color: var(--text-secondary);
        line-height: var(--leading-body);
      }
      .header-actions:empty,
      .card-footer:empty {
        display: none;
      }
      .card-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-3);
        padding-top: var(--space-3);
        border-top: 1px solid var(--border-subtle);
      }
      @media (prefers-reduced-motion: reduce) {
        .arc-card {
          transition: none;
        }
        .arc-card.hoverable:hover {
          transform: none;
        }
      }
    `,
  ],
})
export class ArcCardComponent {
  readonly title = input<string | null>(null);
  readonly description = input<string | null>(null);
  readonly hoverable = input<boolean>(false);
  readonly padded = input<boolean>(true);
  readonly surface = input<'default' | 'muted'>('default');
}
