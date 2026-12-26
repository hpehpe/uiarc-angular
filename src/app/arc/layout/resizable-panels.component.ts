import { Component, ElementRef, input, model, signal, viewChild } from '@angular/core';

@Component({
  selector: 'arc-resizable-panels',
  standalone: true,
  template: `
    <div #container class="panels" [style.height]="height()">
      <div class="pane" [style.flex-basis.%]="ratio()">
        <ng-content select="[arcPaneStart]" />
      </div>

      <div
        class="divider"
        role="separator"
        tabindex="0"
        aria-orientation="vertical"
        [attr.aria-valuenow]="ratio()"
        [attr.aria-valuemin]="minRatio()"
        [attr.aria-valuemax]="maxRatio()"
        [class.dragging]="dragging()"
        (pointerdown)="onDown($event)"
        (pointermove)="onMove($event)"
        (pointerup)="onUp($event)"
        (keydown.arrowLeft)="nudge(-4)"
        (keydown.arrowRight)="nudge(4)"
      >
        <span class="grip" aria-hidden="true"></span>
      </div>

      <div class="pane flex-fill">
        <ng-content select="[arcPaneEnd]" />
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .panels {
        display: flex;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        overflow: hidden;
      }
      .pane {
        min-width: 0;
        padding: var(--space-4);
        overflow: auto;
      }
      .flex-fill { flex: 1; }
      .divider {
        position: relative;
        width: 10px;
        flex: none;
        display: grid;
        place-items: center;
        cursor: col-resize;
        background: var(--surface-muted);
        border-inline: 1px solid var(--border-subtle);
        user-select: none;
      }
      .divider:hover,
      .divider.dragging { background: var(--accent-subtle); }
      .grip {
        width: 3px;
        height: 24px;
        border-radius: 99px;
        background: var(--border-strong);
      }
      .divider.dragging .grip { background: var(--accent); }
    `,
  ],
})
export class ArcResizablePanelsComponent {
  readonly height = input<string>('180px');
  readonly minRatio = input<number>(20);
  readonly maxRatio = input<number>(80);
  readonly ratio = model<number>(45);

  readonly dragging = signal(false);
  private readonly containerRef = viewChild<ElementRef<HTMLElement>>('container');

  onDown(event: PointerEvent): void {
    this.dragging.set(true);
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
  }

  onMove(event: PointerEvent): void {
    if (!this.dragging()) return;
    const rect = this.containerRef()?.nativeElement.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((event.clientX - rect.left) / rect.width) * 100;
    this.ratio.set(Math.round(Math.max(this.minRatio(), Math.min(this.maxRatio(), pct))));
  }

  onUp(event: PointerEvent): void {
    if (!this.dragging()) return;
    this.dragging.set(false);
    (event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
  }

  nudge(delta: number): void {
    this.ratio.update((r) => Math.max(this.minRatio(), Math.min(this.maxRatio(), r + delta)));
  }
}
