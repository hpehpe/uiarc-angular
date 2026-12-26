import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import {
  ArcBrushChartComponent,
  ArcColorPickerComponent,
  ArcGaugeComponent,
  ArcLineChartComponent,
  ArcRangeHistogramSliderComponent,
  ArcRatingComponent,
  ArcReorderableListComponent,
  ArcResizablePanelsComponent,
  ArcShortcutRecorderComponent,
  ArcTreemapComponent,
  ArcWaffleChartComponent,
} from './arc';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ArcColorPickerComponent, ArcRatingComponent],
  template: `
    <arc-color-picker [formControl]="colorCtrl" />
    <arc-rating [formControl]="ratingCtrl" />
  `,
})
class Wave3CvaHost {
  readonly colorCtrl = new FormControl('#0db879');
  readonly ratingCtrl = new FormControl(4);
}

describe('Arc UI Angular — Wave 3', () => {
  it('plots series paths and brush window totals for Line & Brush charts', () => {
    const lineFix = TestBed.createComponent(ArcLineChartComponent);
    lineFix.componentRef.setInput('labels', ['Jan', 'Feb', 'Mar']);
    lineFix.componentRef.setInput('series', [{ id: 'a', label: 'A', values: [10, 20, 30] }]);
    lineFix.detectChanges();
    expect(lineFix.componentInstance.plottedSeries()[0].points.length).toBe(3);

    const brushFix = TestBed.createComponent(ArcBrushChartComponent);
    brushFix.componentRef.setInput('data', [
      { label: 'D1', value: 10 },
      { label: 'D2', value: 25 },
      { label: 'D3', value: 40 },
    ]);
    brushFix.componentInstance.window.set({ start: 1, end: 2 });
    brushFix.detectChanges();
    expect(brushFix.componentInstance.windowTotal()).toBe(65);
  });

  it('computes gauge threshold colors, 100 waffle cells, and sorted treemap tiles', () => {
    const gaugeFix = TestBed.createComponent(ArcGaugeComponent);
    gaugeFix.componentRef.setInput('label', 'Load');
    gaugeFix.componentRef.setInput('value', 90);
    gaugeFix.detectChanges();
    expect(gaugeFix.componentInstance.strokeColor()).toBe('var(--danger)');

    const waffleFix = TestBed.createComponent(ArcWaffleChartComponent);
    waffleFix.componentRef.setInput('segments', [
      { label: 'A', value: 60 },
      { label: 'B', value: 40 },
    ]);
    waffleFix.detectChanges();
    expect(waffleFix.componentInstance.cells().length).toBe(100);

    const treeFix = TestBed.createComponent(ArcTreemapComponent);
    treeFix.componentRef.setInput('items', [
      { label: 'Small', value: 20 },
      { label: 'Large', value: 80 },
    ]);
    treeFix.detectChanges();
    expect(treeFix.componentInstance.tiles()[0].label).toBe('Large');
    expect(treeFix.componentInstance.tiles()[0].pct).toBe(80);
  });

  it('supports ControlValueAccessor on ArcColorPickerComponent and ArcRatingComponent', () => {
    const fix = TestBed.createComponent(Wave3CvaHost);
    fix.detectChanges();

    const hexInput = fix.nativeElement.querySelector('arc-color-picker input') as HTMLInputElement;
    expect(hexInput.value).toBe('#0db879');

    const stars = fix.nativeElement.querySelectorAll('arc-rating button[role="radio"]') as NodeListOf<HTMLButtonElement>;
    expect(stars.length).toBe(5);
    stars[4].click();
    expect(fix.componentInstance.ratingCtrl.value).toBe(5);
  });

  it('updates histogram range highlights, panel ratio, list order, and recorded shortcuts', () => {
    const histFix = TestBed.createComponent(ArcRangeHistogramSliderComponent);
    histFix.componentRef.setInput('bins', [5, 10, 15, 20]);
    histFix.componentInstance.range.set({ min: 0, max: 50 });
    histFix.detectChanges();
    expect(histFix.componentInstance.bars().filter((b) => b.inRange).length).toBe(2);

    const paneFix = TestBed.createComponent(ArcResizablePanelsComponent);
    paneFix.detectChanges();
    paneFix.componentInstance.nudge(10);
    expect(paneFix.componentInstance.ratio()).toBe(55);

    const listFix = TestBed.createComponent(ArcReorderableListComponent);
    listFix.componentInstance.items.set([
      { id: '1', label: 'First' },
      { id: '2', label: 'Second' },
    ]);
    listFix.detectChanges();
    listFix.componentInstance.move(0, 1);
    expect(listFix.componentInstance.items().map((i) => i.id)).toEqual(['2', '1']);

    const recFix = TestBed.createComponent(ArcShortcutRecorderComponent);
    recFix.detectChanges();
    recFix.componentInstance.recording.set(true);
    recFix.componentInstance.onKey(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
    expect(recFix.componentInstance.shortcut()).toBe('⌘ K');
  });
});
