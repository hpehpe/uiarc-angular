import { DOCUMENT } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { App } from './app';
import {
  ArcBarChartComponent,
  ArcButtonComponent,
  ArcConfirmMorphComponent,
  ArcDonutChartComponent,
  ArcInputComponent,
  ArcMoneyInputComponent,
  ArcSortableDataTableComponent,
  ArcSwitchComponent,
  ArcTableColumn,
  ArcThemeService,
  ArcToastService,
} from './arc';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ArcInputComponent, ArcMoneyInputComponent, ArcSwitchComponent],
  template: `
    <arc-input label="Name" [formControl]="nameCtrl" />
    <arc-money-input label="Salary" currency="USD" [formControl]="salaryCtrl" />
    <arc-switch label="Active" [formControl]="activeCtrl" />
  `,
})
class CvaHostComponent {
  readonly nameCtrl = new FormControl('Alice');
  readonly salaryCtrl = new FormControl(125000);
  readonly activeCtrl = new FormControl(true);
}

describe('Arc UI Angular — Wave 1', () => {
  it('applies light/dark mode, accent presets, and density on <html>', () => {
    const theme = TestBed.inject(ArcThemeService);
    const doc = TestBed.inject(DOCUMENT);

    theme.setMode('dark');
    theme.setAccent('violet');
    theme.setDensity('comfortable');
    TestBed.flushEffects();

    expect(doc.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(doc.documentElement.getAttribute('data-accent')).toBe('violet');
    expect(doc.documentElement.getAttribute('data-arc-density')).toBe('comfortable');

    theme.setMode('light');
    theme.setAccent('blue');
    theme.setDensity('default');
    TestBed.flushEffects();

    expect(doc.documentElement.getAttribute('data-theme')).toBe('light');
    expect(doc.documentElement.getAttribute('data-accent')).toBeNull();
    expect(doc.documentElement.getAttribute('data-arc-density')).toBeNull();
  });

  it('guards ArcButtonComponent click emissions while loading or disabled', () => {
    const fixture = TestBed.createComponent(ArcButtonComponent);
    const spy = vi.fn();
    fixture.componentInstance.clicked.subscribe(spy);

    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);

    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);

    fixture.componentRef.setInput('loading', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('supports Reactive Forms ControlValueAccessor across input, money-input, and switch', () => {
    const fixture = TestBed.createComponent(CvaHostComponent);
    fixture.detectChanges();

    const textEl = fixture.nativeElement.querySelector('arc-input input') as HTMLInputElement;
    expect(textEl.value).toBe('Alice');
    textEl.value = 'Bob';
    textEl.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.nameCtrl.value).toBe('Bob');

    const moneyEl = fixture.nativeElement.querySelector('arc-money-input input') as HTMLInputElement;
    expect(moneyEl.value).toBe('1,250.00');
    moneyEl.dispatchEvent(new Event('focus'));
    moneyEl.value = '349.95';
    moneyEl.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.salaryCtrl.value).toBe(34995);

    const switchBtn = fixture.nativeElement.querySelector('arc-switch button[role="switch"]') as HTMLButtonElement;
    expect(switchBtn.getAttribute('aria-checked')).toBe('true');
    switchBtn.click();
    expect(fixture.componentInstance.activeCtrl.value).toBe(false);
  });

  it('runs ArcConfirmMorphComponent through idle -> confirming -> done -> undo', () => {
    const fixture = TestBed.createComponent(ArcConfirmMorphComponent);
    const confirmedSpy = vi.fn();
    const undoneSpy = vi.fn();
    fixture.componentInstance.confirmed.subscribe(confirmedSpy);
    fixture.componentInstance.undone.subscribe(undoneSpy);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    (root.querySelector('button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.phase()).toBe('confirming');

    // Confirm button is the second button in confirming phase or primary confirm button
    const confirmBtn = Array.from(root.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Confirm'),
    ) as HTMLButtonElement;
    confirmBtn.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.phase()).toBe('done');
    expect(confirmedSpy).toHaveBeenCalledTimes(1);

    const undoBtn = Array.from(root.querySelectorAll('button')).find((b) =>
      b.textContent?.toLowerCase().includes('undo'),
    ) as HTMLButtonElement;
    undoBtn.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.phase()).toBe('idle');
    expect(undoneSpy).toHaveBeenCalledTimes(1);
  });

  it('pushes and dismisses toasts via ArcToastService', () => {
    const svc = TestBed.inject(ArcToastService);
    const id = svc.show({ title: 'Synced', tone: 'success', durationMs: 0 });
    expect(svc.toasts().some((t) => t.id === id)).toBe(true);
    svc.dismiss(id);
    expect(svc.toasts().some((t) => t.id === id)).toBe(false);
  });

  it('sorts and filters rows in ArcSortableDataTableComponent', () => {
    type Row = { name: string; amount: number };
    const cols: ArcTableColumn<Row>[] = [
      { key: 'name', label: 'Name' },
      { key: 'amount', label: 'Amount', numeric: true },
    ];
    const rows: Row[] = [
      { name: 'Charlie', amount: 300 },
      { name: 'Alice', amount: 100 },
      { name: 'Bob', amount: 200 },
    ];

    const fixture = TestBed.createComponent(ArcSortableDataTableComponent<Row>);
    fixture.componentRef.setInput('columns', cols);
    fixture.componentRef.setInput('rows', rows);
    fixture.detectChanges();

    fixture.componentInstance.toggleSort('amount');
    expect(fixture.componentInstance.sortedRows().map((r) => r.name)).toEqual(['Alice', 'Bob', 'Charlie']);

    fixture.componentInstance.toggleSort('amount');
    expect(fixture.componentInstance.sortedRows().map((r) => r.name)).toEqual(['Charlie', 'Bob', 'Alice']);

    fixture.componentInstance.query.set('ali');
    expect(fixture.componentInstance.sortedRows().map((r) => r.name)).toEqual(['Alice']);
  });

  it('renders ArcBarChartComponent and ArcDonutChartComponent readouts accurately', () => {
    const barFixture = TestBed.createComponent(ArcBarChartComponent);
    barFixture.componentRef.setInput('title', 'Revenue');
    barFixture.componentRef.setInput('unitPrefix', '$');
    barFixture.componentRef.setInput('data', [
      { label: 'Jan', value: 100 },
      { label: 'Feb', value: 250 },
    ]);
    barFixture.detectChanges();
    expect(barFixture.nativeElement.textContent).toContain('$350');

    const donutFixture = TestBed.createComponent(ArcDonutChartComponent);
    donutFixture.componentRef.setInput('data', [
      { label: 'Base', value: 75 },
      { label: 'Bonus', value: 25 },
    ]);
    donutFixture.detectChanges();
    expect(donutFixture.componentInstance.segments().map((s) => s.pct)).toEqual([75, 25]);
  });

  it('renders the full Wave-1 Showcase application without errors', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Crisp SaaS primitives, tuned for Angular.');
    expect(text).toContain('Recent Pay Runs');
    expect(text).toContain('Monthly Payroll Volume');
  });
});
