import { Component, input } from '@angular/core';

@Component({
  selector: 'arc-scroll-area',
  standalone: true,
  template: `
    <div class="scroll-area" [style.max-height]="maxHeight()" [class.bordered]="bordered()">
      <ng-content />
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .scroll-area {
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        scrollbar-color: var(--border-strong) transparent;
      }
      .scroll-area.bordered {
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
      }
      .scroll-area::-webkit-scrollbar {
        width: 7px;
        height: 7px;
      }
      .scroll-area::-webkit-scrollbar-track {
        background: transparent;
      }
      .scroll-area::-webkit-scrollbar-thumb {
        border-radius: 99px;
        background: var(--border-strong);
      }
      .scroll-area::-webkit-scrollbar-thumb:hover {
        background: var(--text-muted);
      }
    `,
  ],
})
export class ArcScrollAreaComponent {
  readonly maxHeight = input<string>('240px');
  readonly bordered = input<boolean>(true);
}
