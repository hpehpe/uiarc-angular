import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, HostListener, OnDestroy, PLATFORM_ID, inject, input } from '@angular/core';

@Directive({
  selector: '[arcTooltip]',
  standalone: true,
})
export class ArcTooltipDirective implements OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  readonly arcTooltip = input<string>('');
  private tipEl: HTMLElement | null = null;

  @HostListener('mouseenter')
  @HostListener('focus')
  show(): void {
    if (!isPlatformBrowser(this.platformId) || !this.arcTooltip() || this.tipEl) return;
    const rect = this.host.nativeElement.getBoundingClientRect();
    const el = this.doc.createElement('div');
    el.setAttribute('role', 'tooltip');
    el.textContent = this.arcTooltip();
    Object.assign(el.style, {
      position: 'fixed',
      zIndex: '70',
      left: `${rect.left + rect.width / 2}px`,
      top: `${Math.max(8, rect.top - 8)}px`,
      transform: 'translate(-50%, -100%)',
      padding: '4px 9px',
      borderRadius: '8px',
      background: 'var(--foreground)',
      color: 'var(--background)',
      fontSize: '12px',
      fontWeight: '500',
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
      boxShadow: 'var(--shadow-raised)',
    });
    this.doc.body.appendChild(el);
    this.tipEl = el;
  }

  @HostListener('mouseleave')
  @HostListener('blur')
  hide(): void {
    this.tipEl?.remove();
    this.tipEl = null;
  }

  ngOnDestroy(): void {
    this.hide();
  }
}
