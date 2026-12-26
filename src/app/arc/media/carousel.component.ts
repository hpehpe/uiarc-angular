import { Component, computed, input, model } from '@angular/core';

export interface ArcCarouselSlide {
  id: string;
  title: string;
  description: string;
  eyebrow?: string;
}

@Component({
  selector: 'arc-carousel',
  standalone: true,
  template: `
    <div class="carousel" role="region" aria-roledescription="carousel" [attr.aria-label]="ariaLabel()">
      <div class="viewport">
        @if (activeSlide(); as slide) {
          <div class="slide">
            @if (slide.eyebrow) {
              <span class="eyebrow">{{ slide.eyebrow }}</span>
            }
            <h3 class="title">{{ slide.title }}</h3>
            <p class="desc">{{ slide.description }}</p>
          </div>
        }
      </div>

      <div class="footer">
        <div class="dots" role="tablist">
          @for (s of slides(); track s.id; let i = $index) {
            <button
              type="button"
              role="tab"
              class="dot"
              [class.active]="i === safeIndex()"
              [attr.aria-selected]="i === safeIndex()"
              [attr.aria-label]="'Slide ' + (i + 1)"
              (click)="activeIndex.set(i)"
            ></button>
          }
        </div>
        <div class="arrows">
          <button type="button" class="arrow" aria-label="Previous slide" (click)="prev()">←</button>
          <button type="button" class="arrow" aria-label="Next slide" (click)="next()">→</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .carousel {
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-resting);
        overflow: hidden;
        font-family: var(--font-body);
      }
      .viewport {
        padding: var(--space-6);
        min-height: 132px;
        background: var(--arc-gradient-soft);
      }
      .eyebrow {
        display: inline-block;
        margin-bottom: 6px;
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--accent);
      }
      .title { margin: 0 0 6px; font-size: var(--text-xl); font-weight: 500; color: var(--foreground); }
      .desc { margin: 0; font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.5; }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px var(--space-5);
        border-top: 1px solid var(--border-subtle);
      }
      .dots { display: flex; gap: 6px; }
      .dot {
        width: 8px;
        height: 8px;
        padding: 0;
        border: 0;
        border-radius: 99px;
        background: var(--border-strong);
        cursor: pointer;
        transition: width var(--duration-spring) var(--ease-spring),
          background-color var(--duration-fast) var(--ease-standard);
      }
      .dot.active { width: 22px; background: var(--accent); }
      .arrows { display: inline-flex; gap: 6px; }
      .arrow {
        width: 28px;
        height: 28px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--surface);
        color: var(--foreground);
        cursor: pointer;
      }
    `,
  ],
})
export class ArcCarouselComponent {
  readonly slides = input.required<ReadonlyArray<ArcCarouselSlide>>();
  readonly ariaLabel = input<string>('Feature carousel');
  readonly activeIndex = model<number>(0);

  readonly safeIndex = computed(() => {
    const len = this.slides().length;
    if (len === 0) return 0;
    return ((this.activeIndex() % len) + len) % len;
  });

  readonly activeSlide = computed(() => this.slides()[this.safeIndex()] ?? null);

  next(): void {
    const len = this.slides().length;
    if (len > 0) this.activeIndex.set((this.safeIndex() + 1) % len);
  }

  prev(): void {
    const len = this.slides().length;
    if (len > 0) this.activeIndex.set((this.safeIndex() - 1 + len) % len);
  }
}
