import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';

export type ArcThemeMode = 'light' | 'dark';
export type ArcAccentPreset =
  | 'blue'
  | 'neutral'
  | 'violet'
  | 'green'
  | 'amber'
  | 'orange'
  | 'coral'
  | 'rose';
export type ArcDensity = 'default' | 'comfortable';

export const ARC_ACCENT_PRESETS: ReadonlyArray<{ id: ArcAccentPreset; label: string; swatch: string }> = [
  { id: 'blue', label: 'Arc Blue', swatch: '#2563eb' },
  { id: 'neutral', label: 'Neutral', swatch: '#334155' },
  { id: 'violet', label: 'Violet', swatch: '#7747ff' },
  { id: 'green', label: 'Green', swatch: '#0db879' },
  { id: 'amber', label: 'Amber', swatch: '#f3ad20' },
  { id: 'orange', label: 'Orange', swatch: '#f48120' },
  { id: 'coral', label: 'Coral', swatch: '#f15f55' },
  { id: 'rose', label: 'Rose', swatch: '#ed4e9d' },
];

const THEME_STORAGE_KEY = 'arc_angular_theme';
const ACCENT_STORAGE_KEY = 'arc_angular_accent';

/**
 * SSR-safe Arc v2 Theme, Accent & Density controller.
 * Applies `data-theme`, `data-accent`, and `data-arc-density` directly to `<html>`
 * so every Arc component updates smoothly via CSS OKLCH tokens.
 */
@Injectable({ providedIn: 'root' })
export class ArcThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  readonly mode = signal<ArcThemeMode>(this.readInitialMode());
  readonly accent = signal<ArcAccentPreset>(this.readInitialAccent());
  readonly density = signal<ArcDensity>('default');

  constructor() {
    effect(() => {
      const m = this.mode();
      const a = this.accent();
      const d = this.density();
      const root = this.doc?.documentElement;
      if (!root) return;

      root.setAttribute('data-theme', m);
      if (a === 'blue') {
        root.removeAttribute('data-accent');
      } else {
        root.setAttribute('data-accent', a);
      }
      if (d === 'comfortable') {
        root.setAttribute('data-arc-density', 'comfortable');
      } else {
        root.removeAttribute('data-arc-density');
      }

      if (isPlatformBrowser(this.platformId)) {
        try {
          window.localStorage?.setItem(THEME_STORAGE_KEY, m);
          window.localStorage?.setItem(ACCENT_STORAGE_KEY, a);
        } catch {
          // Ignore private-mode storage restrictions
        }
      }
    });
  }

  toggleMode(): void {
    this.mode.update((m) => (m === 'light' ? 'dark' : 'light'));
  }

  setMode(mode: ArcThemeMode): void {
    this.mode.set(mode);
  }

  setAccent(accent: ArcAccentPreset): void {
    this.accent.set(accent);
  }

  setDensity(density: ArcDensity): void {
    this.density.set(density);
  }

  private readInitialMode(): ArcThemeMode {
    if (!isPlatformBrowser(this.platformId)) return 'light';
    try {
      const saved = window.localStorage?.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore
    }
    return 'light';
  }

  private readInitialAccent(): ArcAccentPreset {
    if (!isPlatformBrowser(this.platformId)) return 'blue';
    try {
      const saved = window.localStorage?.getItem(ACCENT_STORAGE_KEY) as ArcAccentPreset | null;
      if (saved && ARC_ACCENT_PRESETS.some((p) => p.id === saved)) return saved;
    } catch {
      // Ignore
    }
    return 'blue';
  }
}
