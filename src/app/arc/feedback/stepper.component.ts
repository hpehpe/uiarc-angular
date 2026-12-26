import { Component, input } from '@angular/core';

export interface ArcStepItem {
  label: string;
  description?: string;
}

@Component({
  selector: 'arc-stepper',
  standalone: true,
  template: `
    <ol class="stepper">
      @for (step of steps(); track step.label; let i = $index; let last = $last) {
        <li
          class="step"
          [class.done]="i < activeIndex()"
          [class.active]="i === activeIndex()"
        >
          <div class="marker">{{ i < activeIndex() ? '✓' : i + 1 }}</div>
          <div class="copy">
            <strong>{{ step.label }}</strong>
            @if (step.description) {
              <small>{{ step.description }}</small>
            }
          </div>
          @if (!last) {
            <span class="connector" aria-hidden="true"></span>
          }
        </li>
      }
    </ol>
  `,
  styles: [
    `
      .stepper {
        display: flex;
        align-items: flex-start;
        gap: var(--space-3);
        list-style: none;
        margin: 0;
        padding: 0;
        flex-wrap: wrap;
      }
      .step {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        flex: 1;
        min-width: 140px;
      }
      .marker {
        width: 26px;
        height: 26px;
        flex: none;
        border-radius: 50%;
        border: 1.5px solid var(--border-strong);
        background: var(--surface);
        color: var(--text-muted);
        font-size: var(--text-xs);
        font-weight: 600;
        display: grid;
        place-items: center;
      }
      .step.active .marker {
        border-color: var(--accent);
        background: var(--accent);
        color: var(--accent-foreground);
      }
      .step.done .marker {
        border-color: var(--success);
        background: var(--success);
        color: #fff;
      }
      .copy {
        display: flex;
        flex-direction: column;
        font-size: var(--text-xs);
      }
      .copy small {
        color: var(--text-muted);
      }
      .connector {
        flex: 1;
        height: 1.5px;
        background: var(--border);
        min-width: 16px;
      }
      .step.done .connector {
        background: var(--success);
      }
    `,
  ],
})
export class ArcStepperComponent {
  readonly steps = input.required<ReadonlyArray<ArcStepItem>>();
  readonly activeIndex = input<number>(0);
}
