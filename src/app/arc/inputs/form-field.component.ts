import { Component, input } from '@angular/core';

@Component({
  selector: 'arc-form-field',
  standalone: true,
  template: `
    <div class="arc-form-field">
      @if (label()) {
        <div class="label-row">
          <label class="label" [attr.for]="forId()">
            {{ label() }}
            @if (required()) {
              <span class="req" aria-hidden="true">*</span>
            }
          </label>
          @if (optionalTag()) {
            <span class="optional">{{ optionalTag() }}</span>
          }
        </div>
      }
      <div class="control-slot">
        <ng-content />
      </div>
      @if (error()) {
        <p class="error" role="alert">{{ error() }}</p>
      } @else if (hint()) {
        <p class="hint">{{ hint() }}</p>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .arc-form-field {
        display: grid;
      }
      .label-row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      .label {
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--foreground);
      }
      .req {
        color: var(--danger);
        margin-left: 2px;
      }
      .optional {
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
      .hint,
      .error {
        margin: 6px 0 0;
        font-family: var(--font-body);
        font-size: var(--text-xs);
      }
      .hint {
        color: var(--text-muted);
      }
      .error {
        color: var(--danger);
      }
    `,
  ],
})
export class ArcFormFieldComponent {
  readonly label = input<string>('');
  readonly forId = input<string | null>(null);
  readonly required = input<boolean>(false);
  readonly optionalTag = input<string | null>(null);
  readonly hint = input<string>('');
  readonly error = input<string>('');
}
