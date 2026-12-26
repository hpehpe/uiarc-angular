import { Component, input } from '@angular/core';

export interface ArcTimelineEvent {
  id: string;
  title: string;
  timestamp: string;
  description?: string;
  actor?: string;
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
}

@Component({
  selector: 'arc-timeline',
  standalone: true,
  template: `
    <ol class="timeline">
      @for (ev of events(); track ev.id; let last = $last) {
        <li class="event">
          <div class="rail" aria-hidden="true">
            <span class="node" [attr.data-tone]="ev.tone ?? 'neutral'"></span>
            @if (!last) {
              <span class="line"></span>
            }
          </div>
          <div class="body">
            <div class="top">
              <span class="title">{{ ev.title }}</span>
              <time class="time">{{ ev.timestamp }}</time>
            </div>
            @if (ev.description) {
              <p class="desc">{{ ev.description }}</p>
            }
            @if (ev.actor) {
              <span class="actor">{{ ev.actor }}</span>
            }
          </div>
        </li>
      }
    </ol>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .timeline {
        margin: 0;
        padding: 0;
        list-style: none;
        font-family: var(--font-body);
      }
      .event {
        display: grid;
        grid-template-columns: 20px 1fr;
        gap: 12px;
      }
      .rail {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .node {
        width: 10px;
        height: 10px;
        margin-top: 5px;
        border-radius: 50%;
        background: var(--text-muted);
        box-shadow: 0 0 0 3px var(--surface);
        flex: none;
      }
      .node[data-tone='info'] { background: var(--info); }
      .node[data-tone='success'] { background: var(--success); }
      .node[data-tone='warning'] { background: var(--warning); }
      .node[data-tone='danger'] { background: var(--danger); }
      .line {
        width: 1.5px;
        flex: 1;
        margin: 4px 0;
        background: var(--border);
      }
      .body {
        padding-bottom: 18px;
        min-width: 0;
      }
      .event:last-child .body {
        padding-bottom: 0;
      }
      .top {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      .title {
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--foreground);
      }
      .time {
        font-size: var(--text-xs);
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
      }
      .desc {
        margin: 4px 0 0;
        font-size: var(--text-xs);
        color: var(--text-secondary);
        line-height: 1.45;
      }
      .actor {
        display: inline-block;
        margin-top: 6px;
        padding: 2px 8px;
        border-radius: var(--radius-pill);
        background: var(--surface-muted);
        border: 1px solid var(--border);
        font-size: 11px;
        color: var(--text-secondary);
      }
    `,
  ],
})
export class ArcTimelineComponent {
  readonly events = input.required<ReadonlyArray<ArcTimelineEvent>>();
}
