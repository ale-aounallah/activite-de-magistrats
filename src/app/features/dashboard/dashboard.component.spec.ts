import { ChangeDetectorRef, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router, Routes } from '@angular/router';
import { TranslateLoader, TranslateModule, TranslateService, type TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { vi } from 'vitest';

import { toUtcDateOnlyFromLocal } from '../../core/domain/date.utils';
import { PeriodSelectionService } from '../../core/services/period-selection.service';
import { DashboardComponent } from './dashboard.component';

class EmptyTranslateLoader implements TranslateLoader {
  getTranslation(_lang: string): Observable<TranslationObject> {
    return of({});
  }
}

@Component({ standalone: true, template: '' })
class StubChildPage {}

const dashboardTestRoutes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      {
        path: 'input',
        data: { guideContext: 'input' },
        component: StubChildPage,
      },
      {
        path: 'result',
        data: { guideContext: 'result' },
        component: StubChildPage,
      },
    ],
  },
];

function componentCdr(component: DashboardComponent): ChangeDetectorRef {
  return (component as unknown as { cdr: ChangeDetectorRef }).cdr;
}

function sameUtcDay(a: Date, b: Date): boolean {
  return (
    a.getUTCFullYear() === b.getUTCFullYear() &&
    a.getUTCMonth() === b.getUTCMonth() &&
    a.getUTCDate() === b.getUTCDate()
  );
}

describe('DashboardComponent syncRouteDerivedState', () => {
  let router: Router;
  let periodService: PeriodSelectionService;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DashboardComponent,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: EmptyTranslateLoader },
        }),
      ],
      providers: [provideRouter(dashboardTestRoutes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    router = TestBed.inject(Router);
    periodService = TestBed.inject(PeriodSelectionService);
    httpMock = TestBed.inject(HttpTestingController);
    TestBed.inject(TranslateService).use('fr');
  });

  afterEach(() => {
    httpMock.verify();
  });

  async function createAt(url: '/input' | '/result') {
    const fixture = TestBed.createComponent(DashboardComponent);
    await router.navigateByUrl(url);
    fixture.detectChanges();
    flushGuideRequestIfAny();
    return fixture;
  }

  function flushGuideRequestIfAny(): void {
    const pending = httpMock.match('./assets/guide/fr.json');
    for (const req of pending) {
      req.flush({ input: { welcome: '', quickReplies: [] }, result: { welcome: '', quickReplies: [] } });
    }
  }

  it('INPUT route → showPeriodPicker true, guideContext input', async () => {
    const fixture = await createAt('/input');
    const component = fixture.componentInstance;

    expect(component.showPeriodPicker).toBe(true);
    expect(component.guideContext).toBe('input');
  });

  it('RESULT route → showPeriodPicker false, guideContext result', async () => {
    const fixture = await createAt('/result');
    const component = fixture.componentInstance;

    expect(component.showPeriodPicker).toBe(false);
    expect(component.guideContext).toBe('result');
  });

  it('entering INPUT from RESULT resets period via setSelectedPeriod / defaultPeriod', async () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    const component = fixture.componentInstance;
    const customStart = toUtcDateOnlyFromLocal(new Date('2024-06-01'));
    const customEnd = toUtcDateOnlyFromLocal(new Date('2024-06-30'));

    await router.navigateByUrl('/result');
    fixture.detectChanges();
    flushGuideRequestIfAny();

    periodService.setSelectedPeriod({ start: customStart, end: customEnd });
    expect(periodService.getSelectedPeriod()?.start.getTime()).toBe(customStart.getTime());

    const originalSetSelectedPeriod = periodService.setSelectedPeriod.bind(periodService);
    const setSelectedPeriod = vi.fn((period: Parameters<PeriodSelectionService['setSelectedPeriod']>[0]) =>
      originalSetSelectedPeriod(period),
    );
    periodService.setSelectedPeriod = setSelectedPeriod;

    await router.navigateByUrl('/input');
    fixture.detectChanges();
    flushGuideRequestIfAny();

    const today = new Date();
    const expectedStart = toUtcDateOnlyFromLocal(new Date(today.getFullYear(), 0, 1));
    const expectedEnd = toUtcDateOnlyFromLocal(today);

    expect(setSelectedPeriod).toHaveBeenCalled();
    expect(component.guideContext).toBe('input');
    expect(toUtcDateOnlyFromLocal(component.defaultPeriod.start).getTime()).toBe(expectedStart.getTime());
    expect(toUtcDateOnlyFromLocal(component.defaultPeriod.end).getTime()).toBe(expectedEnd.getTime());

    const selected = periodService.getSelectedPeriod();
    expect(selected).not.toBeNull();
    expect(selected!.start.getTime()).toBe(expectedStart.getTime());
    expect(selected!.end.getTime()).toBe(expectedEnd.getTime());
    expect(selected!.start.getTime()).not.toBe(customStart.getTime());
  });

  it('calls markForCheck on route-derived state change (OnPush)', async () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    const component = fixture.componentInstance;

    await router.navigateByUrl('/input');
    fixture.detectChanges();
    flushGuideRequestIfAny();

    const markForCheck = vi.spyOn(componentCdr(component), 'markForCheck');
    markForCheck.mockClear();

    await router.navigateByUrl('/result');
    fixture.detectChanges();
    flushGuideRequestIfAny();

    expect(markForCheck).toHaveBeenCalled();
    expect(component.showPeriodPicker).toBe(false);
    expect(component.guideContext).toBe('result');
  });

  it('does not call markForCheck when route context is unchanged', async () => {
    const fixture = await createAt('/input');
    const component = fixture.componentInstance;
    const markForCheck = vi.spyOn(componentCdr(component), 'markForCheck');

    markForCheck.mockClear();

    await router.navigateByUrl('/input');
    fixture.detectChanges();
    flushGuideRequestIfAny();

    expect(markForCheck).not.toHaveBeenCalled();
  });
});
