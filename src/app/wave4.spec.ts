import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import {
  ArcAnimatedCounterComponent,
  ArcAnnouncementBarComponent,
  ArcCardStackComponent,
  ArcCarouselComponent,
  ArcChatThreadComponent,
  ArcCookieConsentComponent,
  ArcJsonViewerComponent,
  ArcMentionInputComponent,
  ArcPlanMatrixComponent,
  ArcReactionsComponent,
  ArcRichTextEditorComponent,
} from './arc';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ArcRichTextEditorComponent],
  template: `<arc-rich-text-editor [formControl]="noteCtrl" />`,
})
class Wave4CvaHost {
  readonly noteCtrl = new FormControl('Initial memo');
}

describe('Arc UI Angular — Wave 4', () => {
  it('formats ArcAnimatedCounterComponent with prefix and decimals', () => {
    const fix = TestBed.createComponent(ArcAnimatedCounterComponent);
    fix.componentRef.setInput('value', 1250.5);
    fix.componentRef.setInput('prefix', '$');
    fix.componentRef.setInput('decimals', 2);
    fix.detectChanges();
    expect(fix.nativeElement.textContent).toContain('$1,250.50');
  });

  it('emits chat messages, completes @mentions, and toggles reactions', () => {
    const chatFix = TestBed.createComponent(ArcChatThreadComponent);
    const sentSpy = vi.fn();
    chatFix.componentInstance.messageSent.subscribe(sentSpy);
    chatFix.componentRef.setInput('messages', []);
    chatFix.detectChanges();
    chatFix.componentInstance.draft.set('Hello team');
    chatFix.componentInstance.send(new Event('submit'));
    expect(sentSpy).toHaveBeenCalledWith('Hello team');

    const mentionFix = TestBed.createComponent(ArcMentionInputComponent);
    mentionFix.componentRef.setInput('candidates', [{ id: '1', handle: 'maria', name: 'Maria' }]);
    mentionFix.componentInstance.value.set('Ping @ma');
    mentionFix.componentInstance.mentionQuery.set('ma');
    expect(mentionFix.componentInstance.suggestions().length).toBe(1);
    mentionFix.componentInstance.insertMention({ id: '1', handle: 'maria', name: 'Maria' });
    expect(mentionFix.componentInstance.value()).toBe('Ping @maria ');

    const reactFix = TestBed.createComponent(ArcReactionsComponent);
    reactFix.componentInstance.items.set([{ emoji: '👍', count: 1, reacted: false }]);
    reactFix.componentInstance.toggle('👍');
    expect(reactFix.componentInstance.items()[0]).toEqual({ emoji: '👍', count: 2, reacted: true });
  });

  it('supports ControlValueAccessor on ArcRichTextEditorComponent and parses JSON in ArcJsonViewerComponent', () => {
    const rteFix = TestBed.createComponent(Wave4CvaHost);
    rteFix.detectChanges();
    const ta = rteFix.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(ta.value).toBe('Initial memo');

    const jsonFix = TestBed.createComponent(ArcJsonViewerComponent);
    jsonFix.componentRef.setInput('data', { ok: true, count: 42, label: 'BVI' });
    jsonFix.detectChanges();
    expect(jsonFix.componentInstance.entries().map((e) => e.type)).toEqual(['boolean', 'number', 'string']);
  });

  it('handles dismissal, deck cycling, carousel nav, cookie prefs, and plan selection', () => {
    const barFix = TestBed.createComponent(ArcAnnouncementBarComponent);
    barFix.componentRef.setInput('message', 'Release');
    barFix.detectChanges();
    barFix.componentInstance.dismiss();
    expect(barFix.componentInstance.dismissed()).toBe(true);

    const stackFix = TestBed.createComponent(ArcCardStackComponent);
    stackFix.componentRef.setInput('cards', [
      { id: '1', title: 'One', body: 'A' },
      { id: '2', title: 'Two', body: 'B' },
    ]);
    stackFix.detectChanges();
    stackFix.componentInstance.next();
    expect(stackFix.componentInstance.index()).toBe(1);

    const carFix = TestBed.createComponent(ArcCarouselComponent);
    carFix.componentRef.setInput('slides', [
      { id: 'a', title: 'A', description: '1' },
      { id: 'b', title: 'B', description: '2' },
    ]);
    carFix.detectChanges();
    carFix.componentInstance.next();
    expect(carFix.componentInstance.activeSlide()?.id).toBe('b');

    const ccFix = TestBed.createComponent(ArcCookieConsentComponent);
    const savedSpy = vi.fn();
    ccFix.componentInstance.saved.subscribe(savedSpy);
    ccFix.detectChanges();
    ccFix.componentInstance.acceptEssential();
    expect(savedSpy).toHaveBeenCalledWith({ essential: true, analytics: false, marketing: false });

    const planFix = TestBed.createComponent(ArcPlanMatrixComponent);
    const planSpy = vi.fn();
    planFix.componentInstance.planSelected.subscribe(planSpy);
    planFix.componentRef.setInput('tiers', [{ id: 'pro', name: 'Pro', price: '$49' }]);
    planFix.componentRef.setInput('rows', [{ feature: 'Sync', values: { pro: true } }]);
    planFix.detectChanges();
    (planFix.nativeElement.querySelector('button') as HTMLButtonElement).click();
    expect(planSpy).toHaveBeenCalledWith(expect.objectContaining({ id: 'pro' }));
  });
});
