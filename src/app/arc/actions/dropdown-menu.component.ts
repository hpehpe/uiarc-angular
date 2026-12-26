import { Component, ElementRef, HostListener, inject, input, output, signal } from '@angular/core';
import { ArcButtonComponent, type ArcButtonSize, type ArcButtonVariant } from './button.component';

export interface ArcMenuItem {
  id: string;
  label: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  separatorBefore?: boolean;
}

@Component({
  selector: 'arc-dropdown-menu',
  standalone: true,
  imports: [ArcButtonComponent],
  template: `
    <div class="dd-root">
      <arc-button
        [variant]="triggerVariant()"
        [size]="triggerSize()"
        (clicked)="toggle()"
      >
        <span>{{ triggerLabel() }}</span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </arc-button>

      @if (open()) {
        <div
          class="dd-panel"
          [class.align-right]="align() === 'right'"
          role="menu"
          (keydown.escape)="close()"
        >
          @for (item of items(); track item.id) {
            @if (item.separatorBefore) {
              <div class="dd-sep" role="separator"></div>
            }
            <button
              type="button"
              role="menuitem"
              class="dd-item"
              [class.danger]="item.danger"
              [disabled]="item.disabled"
              (click)="selectItem(item)"
            >
              <span>{{ item.label }}</span>
              @if (item.shortcut) {
                <kbd class="dd-kbd">{{ item.shortcut }}</kbd>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .dd-root {
        position: relative;
        display: inline-block;
      }
      .dd-panel {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        z-index: 40;
        min-width: 196px;
        padding: 4px;
        border: 1px solid var(--border);
        border-radius: var(--radius-panel);
        background: var(--surface-raised);
        box-shadow: var(--shadow-floating);
        display: flex;
        flex-direction: column;
        gap: 2px;
        animation: arc-dd-in var(--duration-spring) var(--ease-spring) both;
      }
      .dd-panel.align-right {
        left: auto;
        right: 0;
      }
      .dd-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-3);
        width: 100%;
        padding: 7px 10px;
        border: 0;
        border-radius: calc(var(--radius-control) - 4px);
        background: transparent;
        color: var(--foreground);
        font-family: var(--font-body);
        font-size: var(--text-sm);
        text-align: left;
        cursor: pointer;
        transition: background-color var(--duration-instant) var(--ease-standard);
      }
      .dd-item:hover:not(:disabled) {
        background: var(--surface-muted);
      }
      .dd-item.danger {
        color: var(--danger);
      }
      .dd-item:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .dd-sep {
        height: 1px;
        margin: 4px 6px;
        background: var(--border);
      }
      .dd-kbd {
        font-family: inherit;
        font-size: 11px;
        color: var(--text-muted);
      }
      @keyframes arc-dd-in {
        from {
          opacity: 0;
          transform: translateY(-4px) scale(0.97);
        }
      }
    `,
  ],
})
export class ArcDropdownMenuComponent {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly triggerLabel = input<string>('Actions');
  readonly triggerVariant = input<ArcButtonVariant>('secondary');
  readonly triggerSize = input<ArcButtonSize>('md');
  readonly align = input<'left' | 'right'>('left');
  readonly items = input.required<ReadonlyArray<ArcMenuItem>>();

  readonly itemSelected = output<ArcMenuItem>();

  readonly open = signal<boolean>(false);

  toggle(): void {
    this.open.update((v) => !v);
  }

  close(): void {
    this.open.set(false);
  }

  selectItem(item: ArcMenuItem): void {
    if (item.disabled) return;
    this.open.set(false);
    this.itemSelected.emit(item);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }
}
