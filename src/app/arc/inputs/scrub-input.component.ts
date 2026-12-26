import { Component, input, model, signal } from '@angular/core';

@Component({
  selector: 'arc-scrub-input',
  standalone: true,
  template: `
    <div
      class="scrub"
      [class.dragging]="dragging()"
      role="spinbutton"
      [attr.aria-label]="label()"
      [attr.aria-valuenow]="value()"
      [attr.aria-valuemin]="min()"
      [attr.aria-valuemax]="max()"
      (pointerdown)="onDown($event)"
      (pointermove)="onMove($event)"
      (pointerup)="onUp($event)"
    >
      <span class="lbl">{{ label() }}</span>
      <span class="val">{{ value() }}{{ suffix() }}</span>
    </div>
  `,
  styles: [
    `
      :host { display: inline-block; }
      .scrub {
        display: inline-flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        min-width: 140px;
        height: var(--control-height-sm);
        padding: 0 11px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        cursor: ew-resize;
        user-select: none;
        transition: border-color var(--duration-fast) var(--ease-standard);
      }
      .scrub.dragging { border-color: var(--accent); background: var(--accent-subtle); }
      .lbl { color: var(--text-muted); font-weight: 500; }
      .val { color: var(--foreground); font-weight: 600; font-variant-numeric: tabular-nums; }
    `,
  ],
})
export class ArcScrubInputComponent {
  readonly label = input<string>('Value');
  readonly suffix = input<string>('');
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly value = model<number>(25);

  readonly dragging = signal(false);
  private startX = 0;
  private startVal = 0;

  onDown(event: PointerEvent): void {
    this.dragging.set(true);
    this.startX = event.clientX;
    this.startVal = this.value();
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
  }

  onMove(event: PointerEvent): void {
    if (!this.dragging()) return;
    const dx = event.clientX - this.startX;
    const steps = Math.round(dx / 4);
    const next = Math.max(this.min(), Math.min(this.max(), this.startVal + steps * this.step()));
    this.value.set(next);
  }

  onUp(event: PointerEvent): void {
    if (!this.dragging()) return;
    this.dragging.set(false);
    (event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
  }
}
