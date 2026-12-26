import { Component, input, output } from '@angular/core';

export type ArcBadgeTone =
  | 'neutral'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'teal'
  | 'sky'
  | 'orchid'
  | 'violet'
  | 'rose'
  | 'amber';

export type ArcBadgeVariant = 'soft' | 'outline';

@Component({
  selector: 'arc-badge',
  standalone: true,
  template: `
    <span
      class="arc-badge"
      [attr.data-tone]="tone()"
      [class.outline]="variant() === 'outline'"
    >
      @if (dot()) {
        <span class="dot" aria-hidden="true"></span>
      }
      <ng-content />
      @if (removable()) {
        <button
          type="button"
          class="remove-btn"
          [attr.aria-label]="removeLabel()"
          (click)="removed.emit()"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M2.5 2.5L7.5 7.5M7.5 2.5L2.5 7.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          </svg>
        </button>
      }
    </span>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
      }
      .arc-badge {
        --badge-ink: var(--text-secondary);
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 2px 9px;
        border: 1px solid color-mix(in oklab, var(--badge-ink) var(--v2-edge, 18%), var(--surface));
        border-radius: var(--radius-pill);
        background: color-mix(in oklab, var(--badge-ink) var(--v2-tint, 7%), var(--surface));
        color: var(--badge-ink);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        line-height: 1.35;
        white-space: nowrap;
      }
      .arc-badge.outline {
        background: transparent;
      }
      .arc-badge[data-tone='info'] { --badge-ink: var(--info); }
      .arc-badge[data-tone='success'] { --badge-ink: var(--success); }
      .arc-badge[data-tone='warning'] { --badge-ink: var(--warning); }
      .arc-badge[data-tone='danger'] { --badge-ink: var(--danger); }
      .arc-badge[data-tone='teal'] { --badge-ink: var(--tone-teal); }
      .arc-badge[data-tone='sky'] { --badge-ink: var(--tone-sky); }
      .arc-badge[data-tone='orchid'] { --badge-ink: var(--tone-orchid); }
      .arc-badge[data-tone='violet'] { --badge-ink: var(--tone-violet); }
      .arc-badge[data-tone='rose'] { --badge-ink: var(--tone-rose); }
      .arc-badge[data-tone='amber'] { --badge-ink: var(--tone-amber); }
      .dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--badge-ink);
      }
      .remove-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 14px;
        height: 14px;
        margin-right: -3px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: currentColor;
        opacity: 0.72;
        cursor: pointer;
        transition: opacity var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard);
      }
      .remove-btn:hover {
        opacity: 1;
        background: color-mix(in oklab, var(--badge-ink) 16%, transparent);
      }
    `,
  ],
})
export class ArcBadgeComponent {
  readonly tone = input<ArcBadgeTone>('neutral');
  readonly variant = input<ArcBadgeVariant>('soft');
  readonly dot = input<boolean>(false);
  readonly removable = input<boolean>(false);
  readonly removeLabel = input<string>('Remove badge');

  readonly removed = output<void>();
}
