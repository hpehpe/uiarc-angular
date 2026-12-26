import { Component, computed, input, model, output, signal } from '@angular/core';
import { ArcButtonComponent } from '../actions/button.component';

export interface ArcOnboardingStep {
  id: string;
  title: string;
  description?: string;
  actionLabel?: string;
}

@Component({
  selector: 'arc-onboarding-checklist',
  standalone: true,
  imports: [ArcButtonComponent],
  template: `
    <section class="checklist">
      <header class="head">
        <div class="ring-wrap" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 34 34">
            <circle cx="17" cy="17" r="13" fill="none" stroke="var(--surface-muted)" stroke-width="3" />
            <circle
              cx="17"
              cy="17"
              r="13"
              fill="none"
              stroke="var(--accent)"
              stroke-width="3"
              stroke-linecap="round"
              [attr.stroke-dasharray]="circumference"
              [attr.stroke-dashoffset]="dashOffset()"
              transform="rotate(-90 17 17)"
              class="ring-progress"
            />
          </svg>
          <span class="ring-count">{{ completedIds().length }}/{{ steps().length }}</span>
        </div>

        <div class="head-copy">
          <h3 class="title">{{ allDone() ? doneTitle() : title() }}</h3>
          <p class="sub">
            {{ allDone() ? 'Everything is configured and ready.' : remainingSteps().length + ' step(s) left to finish setup' }}
          </p>
        </div>
      </header>

      <div class="steps">
        @for (step of remainingSteps(); track step.id) {
          <div class="step-row" [class.expanded]="expandedId() === step.id">
            <div class="step-top">
              <button
                type="button"
                class="check-btn"
                [attr.aria-label]="'Complete ' + step.title"
                (click)="toggleComplete(step.id)"
              ></button>
              <button type="button" class="step-title-btn" (click)="toggleExpand(step.id)">
                {{ step.title }}
              </button>
            </div>
            @if (expandedId() === step.id && (step.description || step.actionLabel)) {
              <div class="step-detail">
                @if (step.description) {
                  <p class="step-desc">{{ step.description }}</p>
                }
                @if (step.actionLabel) {
                  <arc-button size="sm" variant="primary" (clicked)="runStepAction(step)">
                    {{ step.actionLabel }}
                  </arc-button>
                }
              </div>
            }
          </div>
        }
      </div>

      @if (completedSteps().length > 0) {
        <div class="done-group">
          <button type="button" class="done-toggle" (click)="showCompleted.update(v => !v)">
            <span>Completed ({{ completedSteps().length }})</span>
            <svg [class.rot]="showCompleted()" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          @if (showCompleted()) {
            <div class="done-list">
              @for (step of completedSteps(); track step.id) {
                <div class="done-row">
                  <button
                    type="button"
                    class="check-btn checked"
                    [attr.aria-label]="'Mark ' + step.title + ' incomplete'"
                    (click)="toggleComplete(step.id)"
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                      <path d="M2 5.2L4.2 7.4L8.2 2.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </button>
                  <span class="done-title">{{ step.title }}</span>
                </div>
              }
            </div>
          }
        </div>
      }
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .checklist {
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
        gap: 12px;
        padding: var(--space-4) var(--space-5);
        border-bottom: 1px solid var(--border-subtle);
      }
      .ring-wrap {
        position: relative;
        width: 34px;
        height: 34px;
        flex: none;
      }
      .ring-progress {
        transition: stroke-dashoffset var(--duration-spring) var(--ease-spring);
      }
      .ring-count {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 9px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--foreground);
      }
      .head-copy {
        min-width: 0;
      }
      .title {
        margin: 0;
        font-size: var(--text-base);
        font-weight: 600;
        color: var(--foreground);
      }
      .sub {
        margin: 2px 0 0;
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
      .steps {
        padding: 6px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .step-row {
        border-radius: 11px;
        padding: 9px 10px;
        transition: background-color var(--duration-fast) var(--ease-standard);
      }
      .step-row.expanded {
        background: var(--surface-muted);
      }
      .step-top {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .check-btn {
        display: inline-grid;
        place-items: center;
        width: 18px;
        height: 18px;
        padding: 0;
        border-radius: 50%;
        border: 1.5px solid var(--border-strong);
        background: var(--surface);
        color: var(--control-glyph);
        cursor: pointer;
        flex: none;
      }
      .check-btn.checked {
        border-color: var(--success);
        background: var(--success);
        color: #fff;
      }
      .step-title-btn {
        flex: 1;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        text-align: left;
        cursor: pointer;
      }
      .step-detail {
        padding: 8px 0 2px 28px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
      .step-desc {
        margin: 0;
        font-size: var(--text-xs);
        color: var(--text-secondary);
        line-height: 1.45;
      }
      .done-group {
        border-top: 1px solid var(--border-subtle);
        padding: 8px 14px 10px;
      }
      .done-toggle {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        padding: 4px 0;
        border: 0;
        background: transparent;
        color: var(--text-muted);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
      .done-toggle svg {
        transition: transform var(--duration-fast) var(--ease-standard);
      }
      .done-toggle svg.rot {
        transform: rotate(180deg);
      }
      .done-list {
        margin-top: 6px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .done-row {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .done-title {
        font-size: var(--text-xs);
        color: var(--text-muted);
        text-decoration: line-through;
      }
    `,
  ],
})
export class ArcOnboardingChecklistComponent {
  readonly title = input<string>('Get started');
  readonly doneTitle = input<string>('All set!');
  readonly steps = input.required<ReadonlyArray<ArcOnboardingStep>>();

  readonly completedIds = model<string[]>([]);
  readonly stepAction = output<ArcOnboardingStep>();

  readonly circumference = 2 * Math.PI * 13;
  readonly showCompleted = signal(false);
  private readonly userExpandedId = signal<string | null>(null);

  readonly remainingSteps = computed(() => {
    const done = new Set(this.completedIds());
    return this.steps().filter((s) => !done.has(s.id));
  });

  readonly completedSteps = computed(() => {
    const done = new Set(this.completedIds());
    return this.steps().filter((s) => done.has(s.id));
  });

  readonly allDone = computed(
    () => this.steps().length > 0 && this.remainingSteps().length === 0,
  );

  readonly expandedId = computed(() => {
    const chosen = this.userExpandedId();
    const rem = this.remainingSteps();
    if (chosen && rem.some((s) => s.id === chosen)) return chosen;
    return rem[0]?.id ?? null;
  });

  readonly dashOffset = computed(() => {
    const total = Math.max(1, this.steps().length);
    const frac = this.completedIds().length / total;
    return +(this.circumference * (1 - frac)).toFixed(2);
  });

  toggleExpand(id: string): void {
    this.userExpandedId.set(this.expandedId() === id ? null : id);
  }

  toggleComplete(id: string): void {
    this.completedIds.update((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );
  }

  runStepAction(step: ArcOnboardingStep): void {
    this.stepAction.emit(step);
    if (!this.completedIds().includes(step.id)) {
      this.completedIds.update((cur) => [...cur, step.id]);
    }
  }
}
