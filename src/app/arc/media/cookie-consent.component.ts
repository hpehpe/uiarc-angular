import { Component, input, output, signal } from '@angular/core';
import { ArcSwitchComponent } from '../inputs/switch.component';

export interface ArcCookiePreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
}

@Component({
  selector: 'arc-cookie-consent',
  standalone: true,
  imports: [ArcSwitchComponent],
  template: `
    @if (!decided()) {
      <section class="cc" role="region" aria-label="Cookie preferences">
        <div class="copy">
          <h4 class="title">{{ title() }}</h4>
          <p class="desc">{{ description() }}</p>
        </div>

        @if (customizing()) {
          <div class="toggles">
            <arc-switch label="Essential (always on)" [checked]="true" [disabled]="true" />
            <arc-switch label="Product analytics" [(checked)]="analytics" />
            <arc-switch label="Marketing attribution" [(checked)]="marketing" />
          </div>
        }

        <div class="actions">
          <button type="button" class="btn ghost" (click)="customizing.update(v => !v)">
            {{ customizing() ? 'Hide options' : 'Customize' }}
          </button>
          <button type="button" class="btn secondary" (click)="acceptEssential()">Essential only</button>
          <button type="button" class="btn primary" (click)="customizing() ? saveCustom() : acceptAll()">
            {{ customizing() ? 'Save preferences' : 'Accept all' }}
          </button>
        </div>
      </section>
    }
  `,
  styles: [
    `
      :host { display: block; }
      .cc {
        padding: var(--space-5);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-raised);
        font-family: var(--font-body);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .title { margin: 0 0 4px; font-size: var(--text-sm); font-weight: 600; color: var(--foreground); }
      .desc { margin: 0; font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.45; }
      .toggles {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        padding: 10px 12px;
        border-radius: var(--radius-control);
        background: var(--surface-muted);
      }
      .actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
      .btn {
        height: var(--control-height-sm);
        padding: 0 12px;
        border-radius: var(--radius-control);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
      .btn.ghost { border: 0; background: transparent; color: var(--text-secondary); }
      .btn.secondary { border: 1px solid var(--border); background: var(--surface); color: var(--foreground); }
      .btn.primary { border: 1px solid var(--accent); background: var(--accent); color: var(--accent-foreground); }
    `,
  ],
})
export class ArcCookieConsentComponent {
  readonly title = input<string>('We respect your privacy');
  readonly description = input<string>(
    'We use strictly necessary cookies for authentication and optional analytics to improve payroll workflows.',
  );

  readonly saved = output<ArcCookiePreferences>();

  readonly decided = signal(false);
  readonly customizing = signal(false);
  readonly analytics = signal(true);
  readonly marketing = signal(false);

  acceptAll(): void {
    this.finish({ essential: true, analytics: true, marketing: true });
  }

  acceptEssential(): void {
    this.finish({ essential: true, analytics: false, marketing: false });
  }

  saveCustom(): void {
    this.finish({ essential: true, analytics: this.analytics(), marketing: this.marketing() });
  }

  private finish(prefs: ArcCookiePreferences): void {
    this.decided.set(true);
    this.saved.emit(prefs);
  }
}
