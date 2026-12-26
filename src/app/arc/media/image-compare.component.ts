import { Component, input, model } from '@angular/core';

@Component({
  selector: 'arc-image-compare',
  standalone: true,
  template: `
    <div class="compare" [style.height]="height()">
      <div class="layer after">
        <ng-content select="[arcCompareAfter]" />
        <span class="tag right">{{ afterLabel() }}</span>
      </div>

      <div class="layer before" [style.clip-path]="'inset(0 ' + (100 - position()) + '% 0 0)'">
        <ng-content select="[arcCompareBefore]" />
        <span class="tag left">{{ beforeLabel() }}</span>
      </div>

      <div class="divider" [style.left.%]="position()" aria-hidden="true">
        <span class="knob">↔</span>
      </div>

      <input
        type="range"
        class="scrubber"
        min="0"
        max="100"
        [value]="position()"
        [attr.aria-label]="ariaLabel()"
        (input)="onInput($event)"
      />
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .compare {
        position: relative;
        overflow: hidden;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface-muted);
        user-select: none;
      }
      .layer { position: absolute; inset: 0; }
      .tag {
        position: absolute;
        top: 10px;
        padding: 2px 8px;
        border-radius: var(--radius-pill);
        background: color-mix(in oklab, var(--surface) 88%, transparent);
        border: 1px solid var(--border);
        font-family: var(--font-body);
        font-size: 11px;
        font-weight: 600;
        color: var(--foreground);
      }
      .tag.left { left: 10px; }
      .tag.right { right: 10px; }
      .divider {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 2px;
        background: var(--accent);
        transform: translateX(-1px);
        pointer-events: none;
      }
      .knob {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: var(--surface);
        border: 1px solid var(--border-strong);
        box-shadow: var(--shadow-raised);
        display: grid;
        place-items: center;
        font-size: 12px;
        color: var(--foreground);
      }
      .scrubber {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        cursor: ew-resize;
      }
    `,
  ],
})
export class ArcImageCompareComponent {
  readonly beforeLabel = input<string>('Before');
  readonly afterLabel = input<string>('After');
  readonly height = input<string>('170px');
  readonly ariaLabel = input<string>('Compare before and after');
  readonly position = model<number>(50);

  onInput(event: Event): void {
    this.position.set(Number((event.target as HTMLInputElement).value));
  }
}
