import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  PLATFORM_ID,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import type { ArcMenuItem } from '../actions/dropdown-menu.component';

@Component({
  selector: 'arc-context-menu',
  standalone: true,
  template: `
    <div class="ctx-zone" (contextmenu)="onContext($event)">
      <ng-content />
    </div>

    @if (open()) {
      <div
        class="ctx-menu"
        role="menu"
        [style.left.px]="pos().x"
        [style.top.px]="pos().y"
        (click)="$event.stopPropagation()"
      >
        @for (item of items(); track item.id) {
          <button
            type="button"
            role="menuitem"
            class="ctx-item"
            [class.danger]="item.danger"
            [disabled]="item.disabled"
            (click)="select(item)"
          >
            {{ item.label }}
          </button>
        }
      </div>
    }
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .ctx-menu {
        position: fixed;
        z-index: 70;
        min-width: 180px;
        padding: 5px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        box-shadow: var(--shadow-floating);
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .ctx-item {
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
      .ctx-item:hover:not(:disabled) {
        background: var(--surface-muted);
      }
      .ctx-item.danger {
        color: var(--danger);
      }
      .ctx-item:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
    `,
  ],
})
export class ArcContextMenuComponent {
  private readonly platformId = inject(PLATFORM_ID);

  readonly items = input.required<ReadonlyArray<ArcMenuItem>>();
  readonly itemSelected = output<ArcMenuItem>();

  readonly open = signal(false);
  readonly pos = signal({ x: 0, y: 0 });

  onContext(event: MouseEvent): void {
    event.preventDefault();
    this.pos.set({ x: event.clientX, y: event.clientY });
    this.open.set(true);
  }

  select(item: ArcMenuItem): void {
    if (item.disabled) return;
    this.open.set(false);
    this.itemSelected.emit(item);
  }

  @HostListener('document:click')
  onDocClick(): void {
    if (this.open() && isPlatformBrowser(this.platformId)) this.open.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.open.set(false);
  }
}
