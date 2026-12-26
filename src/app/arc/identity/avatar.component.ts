import { Component, computed, input, signal } from '@angular/core';
import type { ArcStatusState } from '../data/status-dot.component';

export type ArcAvatarSize = 'xs' | 'sm' | 'md' | 'lg';

const TONE_VARS = [
  'var(--tone-teal)',
  'var(--tone-sky)',
  'var(--tone-orchid)',
  'var(--tone-violet)',
  'var(--tone-rose)',
  'var(--tone-amber)',
];

@Component({
  selector: 'arc-avatar',
  standalone: true,
  template: `
    <span
      class="avatar"
      [class.xs]="size() === 'xs'"
      [class.sm]="size() === 'sm'"
      [class.md]="size() === 'md'"
      [class.lg]="size() === 'lg'"
      [style.--av-tone]="toneVar()"
      [attr.title]="name()"
    >
      @if (src() && !imgFailed()) {
        <img [src]="src()" [alt]="name()" class="img" (error)="imgFailed.set(true)" />
      } @else {
        <span class="initials" [attr.aria-label]="name()">{{ initials() }}</span>
      }
      @if (status()) {
        <span class="presence" [attr.data-state]="status()" aria-hidden="true"></span>
      }
    </span>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
      }
      .avatar {
        position: relative;
        display: inline-grid;
        place-items: center;
        border-radius: 50%;
        background: color-mix(in oklab, var(--av-tone, var(--accent)) 16%, var(--surface-muted));
        color: var(--av-tone, var(--foreground));
        border: 1px solid color-mix(in oklab, var(--av-tone, var(--border)) 24%, var(--surface));
        font-family: var(--font-body);
        font-weight: 600;
        user-select: none;
        flex: none;
      }
      .xs { width: 24px; height: 24px; font-size: 10px; }
      .sm { width: 30px; height: 30px; font-size: 11px; }
      .md { width: 36px; height: 36px; font-size: 13px; }
      .lg { width: 46px; height: 46px; font-size: 16px; }
      .img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
      }
      .presence {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        border: 2px solid var(--surface);
        background: var(--text-muted);
      }
      .presence[data-state='online'] { background: var(--success); }
      .presence[data-state='busy'] { background: var(--danger); }
      .presence[data-state='away'],
      .presence[data-state='degraded'] { background: var(--warning); }
    `,
  ],
})
export class ArcAvatarComponent {
  readonly name = input.required<string>();
  readonly src = input<string | null>(null);
  readonly size = input<ArcAvatarSize>('md');
  readonly status = input<ArcStatusState | null>(null);

  readonly imgFailed = signal(false);

  readonly initials = computed(() => {
    const parts = this.name().trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  });

  readonly toneVar = computed(() => {
    const s = this.name();
    let hash = 0;
    for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) | 0;
    return TONE_VARS[Math.abs(hash) % TONE_VARS.length];
  });
}
