import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'arc-kbd',
  standalone: true,
  template: `
    <span class="kbd-group">
      @for (key of parsedKeys(); track $index) {
        <kbd class="keycap">{{ key }}</kbd>
      }
    </span>
  `,
  styles: [
    `
      :host { display: inline-flex; }
      .kbd-group { display: inline-flex; align-items: center; gap: 4px; }
      .keycap {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 22px;
        height: 22px;
        padding: 0 6px;
        border: 1px solid var(--border-strong);
        border-bottom-width: 2px;
        border-radius: 6px;
        background: var(--surface-muted);
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: 11px;
        font-weight: 500;
        line-height: 1;
      }
    `,
  ],
})
export class ArcKbdComponent {
  readonly keys = input.required<string | ReadonlyArray<string>>();

  readonly parsedKeys = computed(() => {
    const raw = this.keys();
    if (Array.isArray(raw)) return raw;
    return String(raw).split(/\s+|\+(?=.)/).filter(Boolean);
  });
}
