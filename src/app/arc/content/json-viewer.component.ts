import { Component, computed, input, signal } from '@angular/core';

interface JsonEntry {
  key: string;
  value: unknown;
  type: 'string' | 'number' | 'boolean' | 'null' | 'object' | 'array';
  preview: string;
}

@Component({
  selector: 'arc-json-viewer',
  standalone: true,
  template: `
    <div class="jv">
      <header class="head">
        <span class="title">{{ title() }}</span>
        <button type="button" class="toggle-btn" (click)="collapsed.update(v => !v)">
          {{ collapsed() ? 'Expand' : 'Collapse' }}
        </button>
      </header>

      @if (!collapsed()) {
        <div class="body">
          @for (entry of entries(); track entry.key) {
            <div class="row">
              <span class="key">"{{ entry.key }}"</span><span class="colon">:</span>
              <span class="val" [attr.data-type]="entry.type">{{ entry.preview }}</span>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .jv {
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        overflow: hidden;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12px;
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 12px;
        border-bottom: 1px solid var(--border-subtle);
        background: var(--surface-muted);
      }
      .title { font-family: var(--font-body); font-size: var(--text-xs); font-weight: 600; color: var(--foreground); }
      .toggle-btn {
        border: 0;
        background: transparent;
        color: var(--accent);
        font-family: var(--font-body);
        font-size: var(--text-xs);
        cursor: pointer;
      }
      .body { padding: 10px 14px; display: flex; flex-direction: column; gap: 4px; overflow-x: auto; }
      .row { line-height: 1.5; }
      .key { color: var(--tone-violet); }
      .colon { color: var(--text-muted); margin-right: 6px; }
      .val[data-type='string'] { color: var(--tone-green); }
      .val[data-type='number'] { color: var(--tone-sky); }
      .val[data-type='boolean'] { color: var(--tone-amber); }
      .val[data-type='null'] { color: var(--text-muted); font-style: italic; }
      .val[data-type='object'],
      .val[data-type='array'] { color: var(--text-secondary); }
    `,
  ],
})
export class ArcJsonViewerComponent {
  readonly title = input<string>('Payload JSON');
  readonly data = input.required<Record<string, unknown>>();
  readonly collapsed = signal(false);

  readonly entries = computed<JsonEntry[]>(() =>
    Object.entries(this.data()).map(([key, value]) => {
      if (value === null) return { key, value, type: 'null', preview: 'null' };
      if (Array.isArray(value)) return { key, value, type: 'array', preview: JSON.stringify(value) };
      const t = typeof value;
      if (t === 'string') return { key, value, type: 'string', preview: `"${value}"` };
      if (t === 'number') return { key, value, type: 'number', preview: String(value) };
      if (t === 'boolean') return { key, value, type: 'boolean', preview: String(value) };
      return { key, value, type: 'object', preview: JSON.stringify(value) };
    }),
  );
}
