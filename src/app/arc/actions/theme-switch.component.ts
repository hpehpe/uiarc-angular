import { Component, inject, input } from '@angular/core';
import { ARC_ACCENT_PRESETS, ArcThemeService } from '../theme.service';

@Component({
  selector: 'arc-theme-switch',
  standalone: true,
  template: `
    <div class="theme-bar">
      <button
        type="button"
        class="mode-btn"
        [attr.aria-label]="theme.mode() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
        (click)="theme.toggleMode()"
      >
        @if (theme.mode() === 'dark') {
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <span>Light</span>
        } @else {
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
          <span>Dark</span>
        }
      </button>

      @if (showAccents()) {
        <div class="accent-strip" role="radiogroup" aria-label="Accent color">
          @for (a of accents; track a.id) {
            <button
              type="button"
              role="radio"
              class="swatch"
              [style.background]="a.swatch"
              [class.selected]="theme.accent() === a.id"
              [attr.aria-checked]="theme.accent() === a.id"
              [attr.title]="a.label"
              [attr.aria-label]="a.label"
              (click)="theme.setAccent(a.id)"
            ></button>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .theme-bar {
        display: inline-flex;
        align-items: center;
        gap: var(--space-3);
        flex-wrap: wrap;
      }
      .mode-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: var(--control-height-sm);
        padding: 0 11px;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
        transition: background-color var(--duration-fast) var(--ease-standard), transform var(--duration-instant) var(--ease-spring);
      }
      .mode-btn:hover {
        background: var(--surface-muted);
      }
      .mode-btn:active {
        transform: scale(var(--press-scale, 0.97));
      }
      .accent-strip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 8px;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
      }
      .swatch {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 2px solid transparent;
        cursor: pointer;
        transition: transform var(--duration-spring) var(--ease-spring);
      }
      .swatch:hover {
        transform: scale(1.18);
      }
      .swatch.selected {
        box-shadow: 0 0 0 2px var(--surface), 0 0 0 3.5px var(--foreground);
      }
    `,
  ],
})
export class ArcThemeSwitchComponent {
  readonly theme = inject(ArcThemeService);
  readonly showAccents = input<boolean>(true);
  readonly accents = ARC_ACCENT_PRESETS;
}
