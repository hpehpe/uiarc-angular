import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import {
  ArcComparisonTableBlockComponent,
  ArcContactSectionBlockComponent,
  ArcCtaSectionBlockComponent,
  ArcFaqSectionBlockComponent,
  ArcPageHeaderBlockComponent,
  ArcSiteFooterBlockComponent,
  ArcStatsBandBlockComponent,
} from './arc';

describe('Arc UI Angular — High-Reuse Page Blocks', () => {
  it('renders ArcPageHeaderBlockComponent with breadcrumbs and title', () => {
    const fix = TestBed.createComponent(ArcPageHeaderBlockComponent);
    fix.componentRef.setInput('title', 'Pay Runs');
    fix.componentRef.setInput('breadcrumbs', [{ label: 'Home' }, { label: 'Pay Runs' }]);
    fix.detectChanges();
    expect(fix.nativeElement.textContent).toContain('Pay Runs');
    expect(fix.nativeElement.textContent).toContain('Home');
  });

  it('renders ArcStatsBandBlockComponent and ArcComparisonTableBlockComponent', () => {
    const statsFix = TestBed.createComponent(ArcStatsBandBlockComponent);
    statsFix.componentRef.setInput('items', [{ label: 'Staff', value: '186' }]);
    statsFix.detectChanges();
    expect(statsFix.nativeElement.textContent).toContain('186');

    const compFix = TestBed.createComponent(ArcComparisonTableBlockComponent);
    compFix.componentRef.setInput('columns', [{ id: 'us', label: 'CaribPay', highlighted: true }]);
    compFix.componentRef.setInput('rows', [{ criterion: 'Xero Sync', values: { us: true } }]);
    compFix.detectChanges();
    expect(compFix.nativeElement.textContent).toContain('Xero Sync');
    expect(compFix.nativeElement.textContent).toContain('✓');
  });

  it('validates and submits ArcContactSectionBlockComponent', () => {
    const fix = TestBed.createComponent(ArcContactSectionBlockComponent);
    const spy = vi.fn();
    fix.componentInstance.submitted.subscribe(spy);
    fix.detectChanges();

    fix.componentInstance.onSubmit(new Event('submit'));
    expect(spy).not.toHaveBeenCalled();
    expect(fix.componentInstance.errorMsg()).toContain('valid email');

    fix.componentInstance.name.set('Maria');
    fix.componentInstance.email.set('maria@coralbay.ky');
    fix.componentInstance.message.set('Need BVI payroll');
    fix.componentInstance.onSubmit(new Event('submit'));
    expect(spy).toHaveBeenCalledWith({
      name: 'Maria',
      email: 'maria@coralbay.ky',
      company: '',
      message: 'Need BVI payroll',
    });
    expect(fix.componentInstance.sent()).toBe(true);
  });

  it('emits events from FAQ CTA, CTA section, and Site Footer links', () => {
    const faqFix = TestBed.createComponent(ArcFaqSectionBlockComponent);
    const faqSpy = vi.fn();
    faqFix.componentInstance.ctaClick.subscribe(faqSpy);
    faqFix.componentRef.setInput('items', [{ id: '1', title: 'Q1', content: 'A1' }]);
    faqFix.componentRef.setInput('ctaLabel', 'Docs');
    faqFix.detectChanges();
    (faqFix.nativeElement.querySelector('arc-button button') as HTMLButtonElement).click();
    expect(faqSpy).toHaveBeenCalledTimes(1);

    const ctaFix = TestBed.createComponent(ArcCtaSectionBlockComponent);
    const ctaSpy = vi.fn();
    ctaFix.componentInstance.primaryClick.subscribe(ctaSpy);
    ctaFix.componentRef.setInput('title', 'Start now');
    ctaFix.detectChanges();
    (ctaFix.nativeElement.querySelector('arc-button button') as HTMLButtonElement).click();
    expect(ctaSpy).toHaveBeenCalledTimes(1);

    const footFix = TestBed.createComponent(ArcSiteFooterBlockComponent);
    const footSpy = vi.fn();
    footFix.componentInstance.linkClick.subscribe(footSpy);
    footFix.componentRef.setInput('brand', 'CaribPay');
    footFix.componentRef.setInput('columns', [{ heading: 'Product', links: [{ label: 'Pricing' }] }]);
    footFix.detectChanges();
    (footFix.nativeElement.querySelector('a.link') as HTMLAnchorElement).click();
    expect(footSpy).toHaveBeenCalledWith({ label: 'Pricing' });
  });
});
