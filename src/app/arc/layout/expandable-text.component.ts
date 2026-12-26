import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'arc-expandable-text',
  standalone: true,
  template: `
    <div class="et">
      <p class="copy" [class.clamped]="!expanded()" [style.--lines]="lines()">{{ text() }}</p>
      <button type="button" class="toggle" (click)="expanded.update(v => !v)">
        {{ expanded() ? lessLabel() : moreLabel() }}
      </button>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .et { font-family: var(--font-body); }
      .copy {
        margin: 0;
        font-size: var(--text-sm);
        line-height: 1.5;
        color: var(--text-secondary);
      }
      .copy.clamped {
        display: -webkit-box;
        -webkit-line-clamp: var(--lines, 2);
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .toggle {
        margin-top: 5px;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--accent);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
    `,
  ],
})
export class ArcExpandableTextComponent {
  readonly text = input.required<string>();
  readonly lines = input<number>(2);
  readonly moreLabel = input<string>('Show more');
  readonly lessLabel = input<string>('Show less');
  readonly expanded = signal(false);
}
