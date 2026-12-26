import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

export interface ArcNotificationItem {
  id: string;
  title: string;
  body?: string;
  timestamp: string;
  read?: boolean;
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
}

@Component({
  selector: 'arc-notification-center',
  standalone: true,
  template: `
    <div class="notif-wrap">
      <button
        type="button"
        class="bell-btn"
        [attr.aria-expanded]="open()"
        [attr.aria-label]="'Notifications (' + unreadCount() + ' unread)'"
        (click)="open.update(v => !v)"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M12.5 10.5H3.5C4.3 9.7 4.75 8.5 4.75 7V6.25C4.75 4.45 6.2 3 8 3C9.8 3 11.25 4.45 11.25 6.25V7C11.25 8.5 11.7 9.7 12.5 10.5Z"
            stroke="currentColor"
            stroke-width="1.35"
            stroke-linejoin="round"
          />
          <path d="M6.5 12.25C6.8 12.85 7.35 13.25 8 13.25C8.65 13.25 9.2 12.85 9.5 12.25" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" />
        </svg>
        @if (unreadCount() > 0) {
          <span class="badge">{{ unreadCount() > 9 ? '9+' : unreadCount() }}</span>
        }
      </button>

      @if (open()) {
        <div class="panel" [class.align-right]="align() === 'right'" role="dialog" aria-label="Notifications">
          <header class="panel-head">
            <span class="panel-title">Notifications</span>
            @if (unreadCount() > 0) {
              <button type="button" class="mark-all" (click)="markAllRead.emit()">Mark all read</button>
            }
          </header>

          <div class="feed">
            @for (item of items(); track item.id) {
              <button
                type="button"
                class="notif-row"
                [class.unread]="!item.read"
                (click)="itemClick.emit(item)"
              >
                <span class="dot" [attr.data-tone]="item.tone ?? 'info'" [class.hidden]="item.read" aria-hidden="true"></span>
                <div class="copy">
                  <div class="row-top">
                    <span class="row-title">{{ item.title }}</span>
                    <span class="row-time">{{ item.timestamp }}</span>
                  </div>
                  @if (item.body) {
                    <p class="row-body">{{ item.body }}</p>
                  }
                </div>
              </button>
            } @empty {
              <div class="empty">You are all caught up.</div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: inline-block;
        position: relative;
      }
      .notif-wrap {
        position: relative;
      }
      .bell-btn {
        position: relative;
        display: inline-grid;
        place-items: center;
        width: var(--control-height-md);
        height: var(--control-height-md);
        padding: 0;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        color: var(--foreground);
        cursor: pointer;
        transition: background-color var(--duration-fast) var(--ease-standard),
          border-color var(--duration-fast) var(--ease-standard);
      }
      .bell-btn:hover {
        background: var(--surface-muted);
        border-color: var(--border-strong);
      }
      .badge {
        position: absolute;
        top: -5px;
        right: -5px;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: var(--radius-pill);
        background: var(--danger);
        color: #fff;
        font-family: var(--font-body);
        font-size: 10px;
        font-weight: 700;
        display: grid;
        place-items: center;
        font-variant-numeric: tabular-nums;
      }
      .panel {
        position: absolute;
        top: calc(100% + 8px);
        left: 0;
        z-index: 45;
        width: 330px;
        max-width: calc(100vw - 32px);
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
        overflow: hidden;
        font-family: var(--font-body);
      }
      .panel.align-right {
        left: auto;
        right: 0;
      }
      .panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 11px 14px;
        border-bottom: 1px solid var(--border-subtle);
      }
      .panel-title {
        font-size: var(--text-sm);
        font-weight: 600;
        color: var(--foreground);
      }
      .mark-all {
        border: 0;
        padding: 3px 7px;
        border-radius: 7px;
        background: transparent;
        color: var(--accent);
        font-size: var(--text-xs);
        font-weight: 500;
        cursor: pointer;
      }
      .mark-all:hover {
        background: var(--accent-subtle);
      }
      .feed {
        max-height: 300px;
        overflow-y: auto;
      }
      .notif-row {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        width: 100%;
        padding: 11px 14px;
        border: 0;
        border-bottom: 1px solid var(--border-subtle);
        background: transparent;
        text-align: left;
        cursor: pointer;
      }
      .notif-row:last-child {
        border-bottom: 0;
      }
      .notif-row:hover {
        background: var(--surface-muted);
      }
      .notif-row.unread {
        background: color-mix(in oklab, var(--accent) 4%, var(--surface));
      }
      .dot {
        width: 7px;
        height: 7px;
        margin-top: 6px;
        border-radius: 50%;
        background: var(--info);
        flex: none;
      }
      .dot[data-tone='success'] { background: var(--success); }
      .dot[data-tone='warning'] { background: var(--warning); }
      .dot[data-tone='danger'] { background: var(--danger); }
      .dot[data-tone='neutral'] { background: var(--text-muted); }
      .dot.hidden {
        visibility: hidden;
      }
      .copy {
        flex: 1;
        min-width: 0;
      }
      .row-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      .row-title {
        font-size: var(--text-sm);
        font-weight: 500;
        color: var(--foreground);
      }
      .row-time {
        font-size: 11px;
        color: var(--text-muted);
        white-space: nowrap;
      }
      .row-body {
        margin: 3px 0 0;
        font-size: var(--text-xs);
        color: var(--text-secondary);
        line-height: 1.4;
      }
      .empty {
        padding: 28px 16px;
        text-align: center;
        font-size: var(--text-sm);
        color: var(--text-muted);
      }
    `,
  ],
})
export class ArcNotificationCenterComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  readonly items = input.required<ReadonlyArray<ArcNotificationItem>>();
  readonly align = input<'left' | 'right'>('right');

  readonly itemClick = output<ArcNotificationItem>();
  readonly markAllRead = output<void>();

  readonly open = signal(false);
  readonly unreadCount = computed(() => this.items().filter((i) => !i.read).length);

  @HostListener('document:click', ['$event'])
  onDocClick(event: MouseEvent): void {
    if (!this.open() || !isPlatformBrowser(this.platformId)) return;
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.open.set(false);
  }
}
