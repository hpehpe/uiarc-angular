import { Component, computed, input, signal } from '@angular/core';

export interface ArcStackCard {
  id: string;
  title: string;
  subtitle?: string;
  body: string;
  badge?: string;
}

@Component({
  selector: 'arc-card-stack',
  standalone: true,
  template: `
    <div class="stack-wrap">
      <div class="deck">
        @for (entry of layered(); track entry.card.id) {
          <article
            class="card"
            [style.z-index]="entry.zIndex"
            [style.transform]="'translateY(' + entry.offsetY + 'px) scale(' + entry.scale + ')'"
            [style.opacity]="entry.opacity"
            (click)="entry.layer === 0 && next()"
          >
            <div class="top">
              <strong class="title">{{ entry.card.title }}</strong>
              @if (entry.card.badge) {
                <span class="badge">{{ entry.card.badge }}</span>
              }
            </div>
            @if (entry.card.subtitle) {
              <div class="sub">{{ entry.card.subtitle }}</div>
            }
            <p class="body">{{ entry.card.body }}</p>
          </article>
        }
      </div>

      <div class="controls">
        <button type="button" class="nav" (click)="prev()">← Prev</button>
        <span class="idx">{{ index() + 1 }} / {{ cards().length }}</span>
        <button type="button" class="nav" (click)="next()">Next →</button>
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .stack-wrap { font-family: var(--font-body); }
      .deck { position: relative; height: 158px; margin-bottom: 12px; }
      .card {
        position: absolute;
        inset: 0 0 auto 0;
        padding: var(--space-5);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-raised);
        cursor: pointer;
        transition: transform var(--duration-spring) var(--ease-spring),
          opacity var(--duration-standard) var(--ease-standard);
      }
      .top { display: flex; justify-content: space-between; gap: 8px; }
      .title { font-size: var(--text-base); color: var(--foreground); }
      .badge {
        padding: 2px 8px;
        border-radius: var(--radius-pill);
        background: var(--accent-subtle);
        color: var(--accent-strong);
        font-size: 11px;
        font-weight: 600;
      }
      .sub { margin-top: 2px; font-size: var(--text-xs); color: var(--text-muted); }
      .body { margin: 10px 0 0; font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.45; }
      .controls { display: flex; align-items: center; justify-content: space-between; }
      .nav {
        padding: 4px 10px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--surface);
        color: var(--foreground);
        font-size: var(--text-xs);
        cursor: pointer;
      }
      .idx { font-size: var(--text-xs); color: var(--text-muted); font-variant-numeric: tabular-nums; }
    `,
  ],
})
export class ArcCardStackComponent {
  readonly cards = input.required<ReadonlyArray<ArcStackCard>>();
  readonly index = signal(0);

  readonly layered = computed(() => {
    const list = this.cards();
    const len = list.length;
    if (len === 0) return [];
    const cur = this.index() % len;
    const maxVisible = Math.min(3, len);
    return Array.from({ length: maxVisible }, (_, layer) => {
      const card = list[(cur + layer) % len];
      return {
        card,
        layer,
        zIndex: maxVisible - layer,
        offsetY: layer * 10,
        scale: +(1 - layer * 0.04).toFixed(2),
        opacity: +(1 - layer * 0.22).toFixed(2),
      };
    });
  });

  next(): void {
    const len = this.cards().length;
    if (len > 0) this.index.update((i) => (i + 1) % len);
  }

  prev(): void {
    const len = this.cards().length;
    if (len > 0) this.index.update((i) => (i - 1 + len) % len);
  }
}
