import { Injectable, signal } from '@angular/core';

export type ArcToastTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface ArcToastItem {
  id: string;
  title: string;
  description?: string;
  tone: ArcToastTone;
}

@Injectable({ providedIn: 'root' })
export class ArcToastService {
  readonly toasts = signal<ArcToastItem[]>([]);

  show(input: { title: string; description?: string; tone?: ArcToastTone; durationMs?: number }): string {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const item: ArcToastItem = {
      id,
      title: input.title,
      description: input.description,
      tone: input.tone ?? 'neutral',
    };
    this.toasts.update((list) => [item, ...list].slice(0, 5));

    const ms = input.durationMs ?? 3800;
    if (ms > 0) {
      setTimeout(() => this.dismiss(id), ms);
    }
    return id;
  }

  dismiss(id: string): void {
    this.toasts.update((list) => list.filter((t) => t.id !== id));
  }
}
