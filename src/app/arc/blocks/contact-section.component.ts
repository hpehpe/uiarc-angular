import { Component, input, output, signal } from '@angular/core';
import { ArcButtonComponent } from '../actions/button.component';
import { ArcInputComponent } from '../inputs/input.component';
import { ArcTextareaComponent } from '../inputs/textarea.component';

export interface ArcContactSubmission {
  name: string;
  email: string;
  company: string;
  message: string;
}

export interface ArcContactDetail {
  label: string;
  value: string;
}

@Component({
  selector: 'arc-contact-section',
  standalone: true,
  imports: [ArcInputComponent, ArcTextareaComponent, ArcButtonComponent],
  template: `
    <section class="contact">
      <div class="info">
        <h2 class="title">{{ title() }}</h2>
        @if (description()) {
          <p class="desc">{{ description() }}</p>
        }
        @if (details().length > 0) {
          <dl class="details">
            @for (d of details(); track d.label) {
              <div class="detail-row">
                <dt>{{ d.label }}</dt>
                <dd>{{ d.value }}</dd>
              </div>
            }
          </dl>
        }
      </div>

      <form class="form" (submit)="onSubmit($event)">
        <div class="row-2">
          <arc-input label="Name" placeholder="Jane Doe" [required]="true" [(value)]="name" />
          <arc-input label="Work email" type="email" placeholder="jane@company.com" [required]="true" [(value)]="email" />
        </div>
        <arc-input label="Company / Property" placeholder="Coral Bay Resort" [(value)]="company" />
        <arc-textarea label="How can we help?" placeholder="Tell us about your team size, jurisdictions, or ledger..." [rows]="3" [(value)]="message" />

        @if (errorMsg()) {
          <p class="err" role="alert">{{ errorMsg() }}</p>
        }
        @if (sent()) {
          <p class="ok" role="status">{{ successMessage() }}</p>
        }

        <div class="submit-row">
          <arc-button type="submit" variant="primary">{{ submitLabel() }}</arc-button>
        </div>
      </form>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .contact {
        display: grid;
        grid-template-columns: minmax(220px, 0.9fr) 1.3fr;
        gap: var(--space-8);
        padding: var(--space-6);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        font-family: var(--font-body);
      }
      @media (max-width: 760px) {
        .contact { grid-template-columns: 1fr; }
      }
      .title {
        margin: 0;
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 500;
        letter-spacing: -0.02em;
        color: var(--foreground);
      }
      .desc { margin: 8px 0 0; font-size: var(--text-sm); line-height: 1.5; color: var(--text-secondary); }
      .details { margin: 20px 0 0; display: flex; flex-direction: column; gap: 12px; }
      .detail-row dt { font-size: var(--text-xs); color: var(--text-muted); }
      .detail-row dd { margin: 2px 0 0; font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .form { display: flex; flex-direction: column; gap: 14px; }
      .row-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }
      .err { margin: 0; font-size: var(--text-xs); color: var(--danger); }
      .ok { margin: 0; font-size: var(--text-xs); color: var(--success); font-weight: 500; }
      .submit-row { display: flex; justify-content: flex-end; }
    `,
  ],
})
export class ArcContactSectionBlockComponent {
  readonly title = input<string>('Talk to our team');
  readonly description = input<string | null>(null);
  readonly details = input<ReadonlyArray<ArcContactDetail>>([]);
  readonly submitLabel = input<string>('Send message');
  readonly successMessage = input<string>('Message sent — we will reply within one business day.');

  readonly submitted = output<ArcContactSubmission>();

  readonly name = signal('');
  readonly email = signal('');
  readonly company = signal('');
  readonly message = signal('');
  readonly errorMsg = signal('');
  readonly sent = signal(false);

  onSubmit(event: Event): void {
    event.preventDefault();
    const n = this.name().trim();
    const e = this.email().trim();
    const m = this.message().trim();
    if (!n || !e || !e.includes('@') || !m) {
      this.errorMsg.set('Please enter your name, a valid email, and a short message.');
      this.sent.set(false);
      return;
    }
    this.errorMsg.set('');
    this.sent.set(true);
    this.submitted.emit({ name: n, email: e, company: this.company().trim(), message: m });
    this.message.set('');
  }
}
