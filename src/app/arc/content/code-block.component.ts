import { Component, computed, input } from '@angular/core';
import { ArcCopyButtonComponent } from '../actions/copy-button.component';

@Component({
  selector: 'arc-code-block',
  standalone: true,
  imports: [ArcCopyButtonComponent],
  template: `
    <div class="cb">
      <header class="head">
        <span class="meta">{{ filename() || language() }}</span>
        <arc-copy-button [value]="code()" label="Copy" size="sm" variant="ghost" />
      </header>
      <pre class="pre"><code>@for (line of lines(); track $index) {<span class="line">@if (showLineNumbers()) {<span class="ln">{{ $index + 1 }}</span>}<span class="txt">{{ line }}</span></span>}</code></pre>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .cb {
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface-muted);
        overflow: hidden;
      }
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 6px 10px 6px 14px;
        border-bottom: 1px solid var(--border);
        background: var(--surface);
      }
      .meta {
        font-family: ui-monospace, monospace;
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
      .pre {
        margin: 0;
        padding: 12px 14px;
        overflow-x: auto;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12px;
        line-height: 1.55;
        color: var(--foreground);
      }
      .line { display: block; }
      .ln {
        display: inline-block;
        width: 28px;
        color: var(--text-muted);
        opacity: 0.6;
        user-select: none;
        font-variant-numeric: tabular-nums;
      }
    `,
  ],
})
export class ArcCodeBlockComponent {
  readonly code = input.required<string>();
  readonly language = input<string>('ts');
  readonly filename = input<string | null>(null);
  readonly showLineNumbers = input<boolean>(true);

  readonly lines = computed(() => this.code().split('\n'));
}
