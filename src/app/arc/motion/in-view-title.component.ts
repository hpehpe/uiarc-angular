import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'arc-in-view-title',
  standalone: true,
  template: `<h2 class="title" [class.visible]="visible()">{{ text() }}</h2>`,
  styles: [
    `
      :host { display: block; }
      .title {
        margin: 0;
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 500;
        letter-spacing: -0.025em;
        color: var(--foreground);
        opacity: 0;
        transform: translateY(10px);
        transition: opacity var(--duration-considered) var(--ease-enter),
          transform var(--duration-considered) var(--ease-enter);
      }
      .title.visible { opacity: 1; transform: translateY(0); }
      @media (prefers-reduced-motion: reduce) {
        .title { opacity: 1; transform: none; transition: none; }
      }
    `,
  ],
})
export class ArcInViewTitleComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  readonly text = input.required<string>();
  readonly visible = signal(false);
  private observer: IntersectionObserver | null = null;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof IntersectionObserver === 'undefined') {
      this.visible.set(true);
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          this.visible.set(true);
          this.observer?.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    this.observer.observe(this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
