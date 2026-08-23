import { ChangeDetectorRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { TranslateLoader, TranslateModule, type TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { vi } from 'vitest';

import { toUtcDateOnlyFromLocal } from '../../../../core/domain/date.utils';
import { PeriodSelectionService } from '../../../../core/services/period-selection.service';
import { RawTableComponent } from '../../components/raw-table/raw-table.component';
import { ResultPageComponent } from './result-page.component';

class EmptyTranslateLoader implements TranslateLoader {
  getTranslation(_lang: string): Observable<TranslationObject> {
    return of({});
  }
}

function componentCdr(component: ResultPageComponent): ChangeDetectorRef {
  return (component as unknown as { cdr: ChangeDetectorRef }).cdr;
}

describe('ResultPageComponent', () => {
  let periodService: PeriodSelectionService;
  let routerNavigate: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ResultPageComponent,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: EmptyTranslateLoader },
        }),
      ],
      providers: [provideRouter([])],
    }).compileComponents();

    periodService = TestBed.inject(PeriodSelectionService);
    routerNavigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
  });

  it('binds result and period label on init despite OnPush (regression)', () => {
    const fixture = TestBed.createComponent(ResultPageComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();

    expect(component.result).not.toBeNull();
    expect(component.selectedPeriodLabel).toMatch(/\d{2}\/\d{2}\/\d{4} → \d{2}\/\d{2}\/\d{4}/);
    expect(component.chartData.datasets?.[0]?.data?.length).toBeGreaterThan(0);
  });

  it('calls markForCheck when selectedPeriod$ emits a new period (OnPush regression)', () => {
    const fixture = TestBed.createComponent(ResultPageComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    const markForCheck = vi.spyOn(componentCdr(component), 'markForCheck');

    periodService.setSelectedPeriod({
      start: toUtcDateOnlyFromLocal(new Date('2024-06-01')),
      end: toUtcDateOnlyFromLocal(new Date('2024-06-30')),
    });

    expect(markForCheck).toHaveBeenCalled();
    expect(component.selectedPeriodLabel).toContain('01/06/2024');
    expect(component.selectedPeriodLabel).toContain('30/06/2024');
    expect(component.result).not.toBeNull();
  });

  it('navigates to input when period is null', () => {
    const fixture = TestBed.createComponent(ResultPageComponent);
    fixture.detectChanges();
    routerNavigate.mockClear();

    (
      periodService as unknown as {
        selectedPeriodSubject: { next: (p: null) => void };
      }
    ).selectedPeriodSubject.next(null);

    expect(routerNavigate).toHaveBeenCalledWith(['/dashboard/input']);
  });

  it('keeps raw-table in rowspan mode for typical filtered result (≤50 rows)', () => {
    const fixture = TestBed.createComponent(ResultPageComponent);
    fixture.detectChanges();

    const rawTableDe = fixture.debugElement.query(By.directive(RawTableComponent));
    expect(rawTableDe).not.toBeNull();

    const rawTable = rawTableDe!.componentInstance as RawTableComponent;
    expect(rawTable.rows.length).toBeLessThanOrEqual(50);
    expect(rawTable.rows.length).toBeGreaterThan(0);
    expect(rawTable.useVirtualScroll).toBe(false);

    fixture.detectChanges();
    expect(rawTableDe!.nativeElement.querySelector('.affectations-table--virtual')).toBeNull();
    expect(rawTableDe!.nativeElement.querySelector('[rowspan]')).not.toBeNull();
  });
});
