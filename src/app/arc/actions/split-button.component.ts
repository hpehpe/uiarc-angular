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
import type { ArcMenuItem } from './dropdown-menu.component';

@Component({
  selector: 'arc-split-button',
  standalone: true,
  template: `
    <div class="split">
      <button type="button" class="main-btn" [disabled]="disabled()" (click)="primaryClick.emit()">
        {{ label() }}
      </button>
      <button
        type="button"
        class="caret-btn"
        [disabled]="disabled()"
        [attr.aria-expanded]="open()"
        aria-label="More options"
        (click)="open.update(v => !v)"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      @if (open()) {
        <div class="menu" role="menu">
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
      }
    </div>
  `,
  styles: [
    `
      :host { display: inline-block; position: relative; }
      .split { position: relative; display: inline-flex; }
      .main-btn,
      .caret-btn {
        min-height: var(--control-height-md);
        border: 1px solid var(--accent);
        background: var(--accent);
        color: var(--accent-foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        font-weight: 500;
        cursor: pointer;
      }
      .main-btn {
        padding: 0 14px;
        border-radius: var(--radius-control) 0 0 var(--radius-control);
        border-right: 1px solid rgb(255 255 255 / 0.25);
      }
      .caret-btn {
        display: grid;
        place-items: center;
        width: 32px;
        padding: 0;
        border-left: 0;
        border-radius: 0 var(--radius-control) var(--radius-control) 0;
      }
      .menu {
        position: absolute;
        top: calc(100% + 6px);
        right: 0;
        z-index: 40;
        min-width: 170px;
        padding: 5px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
      }
      .menu-item {
        width: 100%;
        padding: 7px 10px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        text-align: left;
        cursor: pointer;
      }
      .menu-item:hover:not(:disabled) { background: var(--surface-muted); }
      .menu-item.danger { color: var(--danger); }
    `,
  ],
})
export class ArcSplitButtonComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  readonly label = input.required<string>();
  readonly items = input.required<ReadonlyArray<ArcMenuItem>>();
  readonly disabled = input<boolean>(false);

  readonly primaryClick = output<void>();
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
    if (!this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }
}
