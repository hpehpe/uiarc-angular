import { Component, input, output } from '@angular/core';

export interface ArcFooterLink {
  label: string;
  href?: string;
  id?: string;
}

export interface ArcFooterColumn {
  heading: string;
  links: ReadonlyArray<ArcFooterLink>;
}

@Component({
  selector: 'arc-site-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="top">
        <div class="brand-col">
          <div class="brand-name">{{ brand() }}</div>
          @if (tagline()) {
            <p class="tagline">{{ tagline() }}</p>
          }
          <div class="brand-extra">
            <ng-content select="[arcFooterBrand]" />
          </div>
        </div>

        <div class="cols">
          @for (col of columns(); track col.heading) {
            <div class="col">
              <div class="col-head">{{ col.heading }}</div>
              <ul class="link-list">
                @for (lnk of col.links; track lnk.label) {
                  <li>
                    <a
                      class="link"
                      [attr.href]="lnk.href ?? null"
                      (click)="onLink($event, lnk)"
                    >
                      {{ lnk.label }}
                    </a>
                  </li>
                }
              </ul>
            </div>
          }
        </div>
      </div>

      <div class="bottom">
        <span class="copy">{{ copyright() }}</span>
        @if (legalLinks().length > 0) {
          <div class="legal">
            @for (lnk of legalLinks(); track lnk.label) {
              <a class="link" [attr.href]="lnk.href ?? null" (click)="onLink($event, lnk)">
                {{ lnk.label }}
              </a>
            }
          </div>
        }
      </div>
    </footer>
  `,
  styles: [
    `
      :host { display: block; }
      .footer {
        padding: var(--space-8) var(--space-6) var(--space-5);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        font-family: var(--font-body);
      }
      .top {
        display: grid;
        grid-template-columns: minmax(200px, 1.1fr) 2fr;
        gap: var(--space-8);
      }
      @media (max-width: 760px) {
        .top { grid-template-columns: 1fr; }
      }
      .brand-name {
        font-family: var(--font-display);
        font-size: var(--text-lg);
        font-weight: 600;
        color: var(--foreground);
      }
      .tagline {
        margin: 6px 0 0;
        max-width: 34ch;
        font-size: var(--text-xs);
        line-height: 1.5;
        color: var(--text-secondary);
      }
      .brand-extra:empty { display: none; }
      .brand-extra { margin-top: 12px; }
      .cols {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: var(--space-5);
      }
      .col-head {
        margin-bottom: 10px;
        font-size: var(--text-xs);
        font-weight: 600;
        color: var(--foreground);
      }
      .link-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .link {
        font-size: var(--text-xs);
        color: var(--text-secondary);
        text-decoration: none;
        cursor: pointer;
        transition: color var(--duration-fast) var(--ease-standard);
      }
      .link:hover { color: var(--foreground); }
      .bottom {
        margin-top: var(--space-8);
        padding-top: var(--space-4);
        border-top: 1px solid var(--border-subtle);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .copy { font-size: var(--text-xs); color: var(--text-muted); }
      .legal { display: flex; flex-wrap: wrap; gap: 14px; }
    `,
  ],
})
export class ArcSiteFooterBlockComponent {
  readonly brand = input.required<string>();
  readonly tagline = input<string | null>(null);
  readonly columns = input.required<ReadonlyArray<ArcFooterColumn>>();
  readonly legalLinks = input<ReadonlyArray<ArcFooterLink>>([]);
  readonly copyright = input<string>('© 2026 All rights reserved.');

  readonly linkClick = output<ArcFooterLink>();

  onLink(event: MouseEvent, lnk: ArcFooterLink): void {
    if (!lnk.href) {
      event.preventDefault();
    }
    this.linkClick.emit(lnk);
  }
}
