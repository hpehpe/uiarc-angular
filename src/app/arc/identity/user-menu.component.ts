import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import type { ArcMenuItem } from '../actions/dropdown-menu.component';
import { ArcAvatarComponent } from './avatar.component';

@Component({
  selector: 'arc-user-menu',
  standalone: true,
  imports: [ArcAvatarComponent],
  template: `
    <div class="user-menu">
      <button
        type="button"
        class="trigger"
        [attr.aria-expanded]="open()"
        aria-haspopup="menu"
        (click)="open.update(v => !v)"
      >
        <arc-avatar [name]="name()" [src]="avatarUrl()" size="sm" status="online" />
        <div class="meta">
          <span class="name">{{ name() }}</span>
          @if (role()) {
            <span class="role">{{ role() }}</span>
          }
        </div>
        <svg class="chev" [class.rot]="open()" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
          <path d="M3.25 4.8L6.5 8.1L9.75 4.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      @if (open()) {
        <div class="menu" [class.align-right]="align() === 'right'" role="menu">
          <div class="menu-head">
            <div class="head-name">{{ name() }}</div>
            @if (email()) {
              <div class="head-email">{{ email() }}</div>
            }
          </div>
          <div class="menu-list">
            @for (item of items(); track item.id) {
              <button
                type="button"
                role="menuitem"
                class="menu-item"
                [class.danger]="item.danger"
                [disabled]="item.disabled"
                (click)="choose(item)"
              >
                {{ item.label }}
              </button>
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
      .user-menu {
        position: relative;
      }
      .trigger {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        padding: 4px 10px 4px 5px;
        border: 1px solid var(--border);
        border-radius: var(--radius-pill);
        background: var(--surface);
        color: var(--foreground);
        font-family: var(--font-body);
        cursor: pointer;
        transition: border-color var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard);
      }
      .trigger:hover {
        border-color: var(--border-strong);
        background: var(--surface-muted);
      }
      .meta {
        display: flex;
        flex-direction: column;
        text-align: left;
        line-height: 1.2;
      }
      .name {
        font-size: var(--text-xs);
        font-weight: 600;
      }
      .role {
        font-size: 11px;
        color: var(--text-muted);
      }
      .chev {
        color: var(--text-muted);
        transition: transform var(--duration-fast) var(--ease-standard);
      }
      .chev.rot {
        transform: rotate(180deg);
      }
      .menu {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: 40;
        min-width: 220px;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
        overflow: hidden;
      }
      .menu.align-right {
        left: auto;
        right: 0;
      }
      .menu-head {
        padding: 10px 12px;
        border-bottom: 1px solid var(--border-subtle);
      }
      .head-name {
        font-size: var(--text-sm);
        font-weight: 600;
        color: var(--foreground);
      }
      .head-email {
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
      .menu-list {
        padding: 5px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .menu-item {
        width: 100%;
        padding: 7px 9px;
        border: 0;
        border-radius: 9px;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        text-align: left;
        cursor: pointer;
      }
      .menu-item:hover:not(:disabled) {
        background: var(--surface-muted);
      }
      .menu-item.danger {
        color: var(--danger);
      }
      .menu-item:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
    `,
  ],
})
export class ArcUserMenuComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  readonly name = input.required<string>();
  readonly email = input<string | null>(null);
  readonly role = input<string | null>(null);
  readonly avatarUrl = input<string | null>(null);
  readonly items = input.required<ReadonlyArray<ArcMenuItem>>();
  readonly align = input<'left' | 'right'>('right');

  readonly itemSelected = output<ArcMenuItem>();
  readonly open = signal(false);

  choose(item: ArcMenuItem): void {
    if (item.disabled) return;
    this.open.set(false);
    this.itemSelected.emit(item);
  }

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
