import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  PLATFORM_ID,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'arc-signature-pad',
  standalone: true,
  template: `
    <div class="sig">
      <div class="head">
        <span class="lbl">{{ label() }}</span>
        <div class="actions">
          <button type="button" class="btn" [disabled]="!hasInk()" (click)="clear()">Clear</button>
          <button type="button" class="btn primary" [disabled]="!hasInk()" (click)="exportPng()">Save</button>
        </div>
      </div>

      <div class="pad-wrap">
        <canvas
          #canvasEl
          class="canvas"
          [attr.width]="width()"
          [attr.height]="height()"
          (pointerdown)="onDown($event)"
          (pointermove)="onMove($event)"
          (pointerup)="onUp($event)"
          (pointerleave)="onUp($event)"
        ></canvas>
        @if (!hasInk()) {
          <span class="placeholder" aria-hidden="true">{{ placeholder() }}</span>
        }
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .sig { font-family: var(--font-body); }
      .head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
      .lbl { font-size: var(--text-sm); font-weight: 500; color: var(--foreground); }
      .actions { display: inline-flex; gap: 6px; }
      .btn {
        padding: 4px 10px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--surface);
        color: var(--text-secondary);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
      .btn.primary { border-color: var(--accent); background: var(--accent); color: var(--accent-foreground); }
      .btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .pad-wrap {
        position: relative;
        border: 1px dashed var(--border-strong);
        border-radius: var(--radius-control);
        background: var(--surface);
        overflow: hidden;
      }
      .canvas {
        display: block;
        width: 100%;
        height: 130px;
        touch-action: none;
        cursor: crosshair;
      }
      .placeholder {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: var(--text-xs);
        color: var(--text-muted);
        pointer-events: none;
      }
    `,
  ],
})
export class ArcSignaturePadComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('canvasEl');

  readonly label = input<string>('Signature');
  readonly placeholder = input<string>('Sign here with mouse, stylus, or finger');
  readonly width = input<number>(480);
  readonly height = input<number>(140);

  readonly signed = output<string>();
  readonly cleared = output<void>();

  readonly hasInk = signal(false);
  private drawing = false;

  onDown(event: PointerEvent): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    this.drawing = true;
    const pt = this.point(event);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--foreground').trim() || '#111';
    this.hasInk.set(true);
  }

  onMove(event: PointerEvent): void {
    if (!this.drawing) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    const pt = this.point(event);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  }

  onUp(_event: PointerEvent): void {
    this.drawing = false;
  }

  clear(): void {
    const canvas = this.canvasRef()?.nativeElement;
    const ctx = this.getCtx();
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    this.hasInk.set(false);
    this.cleared.emit();
  }

  exportPng(): void {
    const canvas = this.canvasRef()?.nativeElement;
    if (!canvas || !this.hasInk()) return;
    this.signed.emit(canvas.toDataURL('image/png'));
  }

  private getCtx(): CanvasRenderingContext2D | null {
    return this.canvasRef()?.nativeElement.getContext('2d') ?? null;
  }

  private point(event: PointerEvent): { x: number; y: number } {
    const canvas = this.canvasRef()!.nativeElement;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width,
      y: ((event.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height,
    };
  }
}
