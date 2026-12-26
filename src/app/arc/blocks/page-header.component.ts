import { Component, input, output } from '@angular/core';
import {
  ArcBreadcrumbComponent,
  type ArcBreadcrumbItem,
} from '../disclosure/breadcrumb.component';

@Component({
  selector: 'arc-page-header',
  standalone: true,
  imports: [ArcBreadcrumbComponent],
  template: `
    <header class="ph" [class.bordered]="bordered()">
      @if (breadcrumbs().length > 0) {
        <div class="crumbs">
          <arc-breadcrumb [items]="breadcrumbs()" (selected)="breadcrumbSelected.emit($event)" />
        </div>
      }

      <div class="main-row">
        <div class="copy">
          <div class="title-line">
            <h1 class="title">{{ title() }}</h1>
            <ng-content select="[arcPageBadge]" />
          </div>
          @if (description()) {
            <p class="desc">{{ description() }}</p>
          }
        </div>

        <div class="actions">
          <ng-content select="[arcPageActions]" />
        </div>
      </div>

      <div class="bottom-slot">
        <ng-content />
      </div>
    </header>
  `,
  styles: [
    `
      :host { display: block; }
      .ph {
        display: flex;
        flex-direction: column;
        gap: 10px;
        font-family: var(--font-body);
      }
      .ph.bordered {
        padding-bottom: var(--space-5);
        border-bottom: 1px solid var(--border);
      }
      .main-row {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        justify-content: space-between;
        gap: 14px;
      }
      .copy { min-width: 0; flex: 1; }
      .title-line { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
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
        margin: 6px 0 0;
        max-width: 62ch;
        font-size: var(--text-sm);
        line-height: 1.5;
        color: var(--text-secondary);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .actions:empty,
      .bottom-slot:empty { display: none; }
    `,
  ],
})
export class ArcPageHeaderBlockComponent {
  readonly title = input.required<string>();
  readonly description = input<string | null>(null);
  readonly breadcrumbs = input<ReadonlyArray<ArcBreadcrumbItem>>([]);
  readonly bordered = input<boolean>(true);

  readonly breadcrumbSelected = output<ArcBreadcrumbItem>();
}
