import { Component, computed, input } from '@angular/core';
import { ArcAvatarComponent, type ArcAvatarSize } from './avatar.component';

export interface ArcAvatarItem {
  name: string;
  src?: string | null;
}

@Component({
  selector: 'arc-avatar-group',
  standalone: true,
  imports: [ArcAvatarComponent],
  template: `
    <div class="group" role="list" [attr.aria-label]="ariaLabel()">
      @for (person of visible(); track person.name) {
        <div class="slot" role="listitem">
          <arc-avatar [name]="person.name" [src]="person.src ?? null" [size]="size()" />
        </div>
      }
      @if (overflow() > 0) {
        <span class="overflow" [class]="size()" [attr.aria-label]="overflow() + ' more'">
          +{{ overflow() }}
        </span>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
      }
      .group {
        display: inline-flex;
        align-items: center;
      }
      .slot {
        display: inline-flex;
        border-radius: 50%;
        box-shadow: 0 0 0 2px var(--surface);
      }
      .slot + .slot,
      .overflow {
        margin-left: -8px;
      }
      .overflow {
        display: inline-grid;
        place-items: center;
        border-radius: 50%;
        border: 1px solid var(--border);
        box-shadow: 0 0 0 2px var(--surface);
        background: var(--surface-muted);
        color: var(--text-secondary);
        font-family: var(--font-body);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .overflow.xs { width: 24px; height: 24px; font-size: 10px; }
      .overflow.sm { width: 30px; height: 30px; font-size: 11px; }
      .overflow.md { width: 36px; height: 36px; font-size: 12px; }
      .overflow.lg { width: 46px; height: 46px; font-size: 14px; }
    `,
  ],
})
export class ArcAvatarGroupComponent {
  readonly items = input.required<ReadonlyArray<ArcAvatarItem>>();
  readonly max = input<number>(4);
  readonly size = input<ArcAvatarSize>('sm');
  readonly ariaLabel = input<string>('Team members');

  readonly visible = computed(() => this.items().slice(0, Math.max(1, this.max())));
  readonly overflow = computed(() => Math.max(0, this.items().length - this.visible().length));
}
