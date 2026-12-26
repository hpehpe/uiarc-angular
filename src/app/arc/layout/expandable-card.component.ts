import { Component, input, model } from '@angular/core';

@Component({
  selector: 'arc-expandable-card',
  standalone: true,
  template: `
    <article class="ec" [class.open]="expanded()">
      <button
        type="button"
        class="head"
        [attr.aria-expanded]="expanded()"
        (click)="expanded.update(v => !v)"
      >
        <div class="copy">
          <div class="title">{{ title() }}</div>
          @if (subtitle()) {
            <div class="sub">{{ subtitle() }}</div>
          }
        </div>
        <svg class="chev" [class.rot]="expanded()" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      @if (expanded()) {
        <div class="body">
          <ng-content />
        </div>
      }
    </article>
  `,
  styles: [
    `
      :host { display: block; }
      .ec {
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        overflow: hidden;
        font-family: var(--font-body);
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        width: 100%;
        padding: var(--space-4) var(--space-5);
        border: 0;
        background: transparent;
        text-align: left;
        cursor: pointer;
      }
      .head:hover { background: var(--surface-muted); }
      .title { font-size: var(--text-sm); font-weight: 600; color: var(--foreground); }
      .sub { margin-top: 2px; font-size: var(--text-xs); color: var(--text-muted); }
      .chev { color: var(--text-muted); transition: transform var(--duration-fast) var(--ease-standard); }
      .chev.rot { transform: rotate(180deg); }
      .body {
        padding: 0 var(--space-5) var(--space-5);
        border-top: 1px solid var(--border-subtle);
        padding-top: var(--space-4);
      }
    `,
  ],
})
export class ArcExpandableCardComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string | null>(null);
  readonly expanded = model<boolean>(false);
}
