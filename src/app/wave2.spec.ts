import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import {
  ArcCalendarComponent,
  ArcCommandPaletteComponent,
  ArcDateRangePickerComponent,
  ArcMultiSelectComponent,
  ArcOnboardingChecklistComponent,
  ArcOtpInputComponent,
  ArcPhoneInputComponent,
  ArcTimePickerComponent,
  ArcTreeTableComponent,
  ArcUsageMeterComponent,
} from './arc';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ArcMultiSelectComponent, ArcOtpInputComponent, ArcPhoneInputComponent],
  template: `
    <arc-multi-select [options]="opts" [formControl]="multiCtrl" />
    <arc-otp-input [length]="4" [formControl]="otpCtrl" />
    <arc-phone-input [formControl]="phoneCtrl" />
  `,
})
class Wave2CvaHost {
  readonly opts = [
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta' },
  ];
  readonly multiCtrl = new FormControl<string[]>(['a']);
  readonly otpCtrl = new FormControl<string>('1234');
  readonly phoneCtrl = new FormControl<string>('+1-284 555 0100');
}

describe('Arc UI Angular — Wave 2', () => {
  it('renders 42 calendar cells (6 fixed weeks) and emits selected ISO date', () => {
    const fixture = TestBed.createComponent(ArcCalendarComponent);
    const spy = vi.fn();
    fixture.componentInstance.dateSelected.subscribe(spy);
    fixture.detectChanges();

    expect(fixture.componentInstance.cells().length).toBe(42);
    const firstEnabled = fixture.componentInstance.cells().find((c) => c.inMonth && !c.disabled)!;
    fixture.componentInstance.selectCell(firstEnabled);
    expect(spy).toHaveBeenCalledWith(firstEnabled.iso);
    expect(fixture.componentInstance.value()).toBe(firstEnabled.iso);
  });

  it('normalizes reversed two-click date ranges in ArcDateRangePickerComponent', () => {
    const fixture = TestBed.createComponent(ArcDateRangePickerComponent);
    fixture.detectChanges();

    fixture.componentInstance.onDayClick('2026-12-20');
    fixture.componentInstance.onDayClick('2026-12-10');
    expect(fixture.componentInstance.range()).toEqual({ start: '2026-12-10', end: '2026-12-20' });
  });

  it('generates 15-minute slots and formats 12h/24h labels in ArcTimePickerComponent', () => {
    const fixture = TestBed.createComponent(ArcTimePickerComponent);
    fixture.componentRef.setInput('stepMinutes', 15);
    fixture.componentRef.setInput('use24Hour', false);
    fixture.detectChanges();

    expect(fixture.componentInstance.slots().length).toBe(96);
    fixture.componentInstance.select('14:30');
    expect(fixture.componentInstance.displayLabel()).toBe('2:30 PM');
  });

  it('ranks fuzzy queries and selects via Enter in ArcCommandPaletteComponent', () => {
    const fixture = TestBed.createComponent(ArcCommandPaletteComponent);
    const spy = vi.fn();
    fixture.componentInstance.selected.subscribe(spy);
    fixture.componentRef.setInput('items', [
      { id: '1', label: 'Export Xero Journal', group: 'Accounting' },
      { id: '2', label: 'Start New Pay Run', group: 'Payroll' },
    ]);
    fixture.componentInstance.open.set(true);
    fixture.detectChanges();

    fixture.componentInstance.query.set('pay');
    expect(fixture.componentInstance.flatItems().map((i) => i.id)).toEqual(['2']);

    fixture.componentInstance.onKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(spy).toHaveBeenCalledWith(expect.objectContaining({ id: '2' }));
    expect(fixture.componentInstance.open()).toBe(false);
  });

  it('supports ControlValueAccessor on multi-select, otp-input, and phone-input', () => {
    const fixture = TestBed.createComponent(Wave2CvaHost);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Alpha');
    const otpInputs = fixture.nativeElement.querySelectorAll('arc-otp-input input') as NodeListOf<HTMLInputElement>;
    expect(otpInputs.length).toBe(4);
    expect(Array.from(otpInputs).map((i) => i.value).join('')).toBe('1234');

    const phoneInput = fixture.nativeElement.querySelector('arc-phone-input input') as HTMLInputElement;
    expect(phoneInput.value).toBe('555 0100');
  });

  it('expands and collapses hierarchical rows in ArcTreeTableComponent', () => {
    const fixture = TestBed.createComponent(ArcTreeTableComponent);
    fixture.componentRef.setInput('columns', [{ key: 'staff', label: 'Staff' }]);
    fixture.componentRef.setInput('nodes', [
      {
        id: 'p1',
        label: 'Ops',
        values: { staff: 10 },
        children: [{ id: 'c1', label: 'Kitchen', values: { staff: 4 } }],
      },
    ]);
    fixture.detectChanges();
    expect(fixture.componentInstance.flatRows().length).toBe(1);

    fixture.componentInstance.expandAll();
    expect(fixture.componentInstance.flatRows().length).toBe(2);

    fixture.componentInstance.collapseAll();
    expect(fixture.componentInstance.flatRows().length).toBe(1);
  });

  it('computes ok, near, and over states in ArcUsageMeterComponent', () => {
    const fixture = TestBed.createComponent(ArcUsageMeterComponent);
    fixture.componentRef.setInput('label', 'Seats');
    fixture.componentRef.setInput('limit', 100);
    fixture.componentRef.setInput('segments', [{ id: 'a', label: 'Active', value: 60 }]);
    fixture.detectChanges();
    expect(fixture.componentInstance.status()).toBe('ok');

    fixture.componentRef.setInput('segments', [{ id: 'a', label: 'Active', value: 90 }]);
    expect(fixture.componentInstance.status()).toBe('near');

    fixture.componentRef.setInput('segments', [{ id: 'a', label: 'Active', value: 110 }]);
    expect(fixture.componentInstance.status()).toBe('over');
  });

  it('tracks remaining vs completed steps in ArcOnboardingChecklistComponent', () => {
    const fixture = TestBed.createComponent(ArcOnboardingChecklistComponent);
    fixture.componentRef.setInput('steps', [
      { id: 's1', title: 'Step 1', actionLabel: 'Go' },
      { id: 's2', title: 'Step 2' },
    ]);
    fixture.detectChanges();

    expect(fixture.componentInstance.remainingSteps().length).toBe(2);
    fixture.componentInstance.toggleComplete('s1');
    expect(fixture.componentInstance.completedSteps().map((s) => s.id)).toEqual(['s1']);
    expect(fixture.componentInstance.remainingSteps().map((s) => s.id)).toEqual(['s2']);
    fixture.componentInstance.toggleComplete('s2');
    expect(fixture.componentInstance.allDone()).toBe(true);
  });
});
