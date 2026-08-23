import { TestBed } from '@angular/core/testing';
import { TranslateLoader, TranslateModule, type TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';

import { toUtcDateOnlyFromLocal } from '../../../../core/domain/date.utils';
import { PeriodPickerComponent } from './period-picker.component';

class EmptyTranslateLoader implements TranslateLoader {
  getTranslation(_lang: string): Observable<TranslationObject> {
    return of({});
  }
}

describe('PeriodPickerComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        PeriodPickerComponent,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: EmptyTranslateLoader },
        }),
      ],
    }).compileComponents();
  });

  it('uses OnPush and applies defaultPeriod input', () => {
    const fixture = TestBed.createComponent(PeriodPickerComponent);
    const component = fixture.componentInstance;

    expect((PeriodPickerComponent as unknown as { ɵcmp?: { onPush?: boolean } }).ɵcmp?.onPush).toBe(
      true,
    );

    const start = toUtcDateOnlyFromLocal(new Date('2024-02-01'));
    const end = toUtcDateOnlyFromLocal(new Date('2024-02-28'));
    component.defaultPeriod = { start, end };
    fixture.detectChanges();

    expect(component.periodRange).not.toBeNull();
    expect(component.periodRange![0].getTime()).toBe(start.getTime());
    expect(component.periodRange![1].getTime()).toBe(end.getTime());
  });
});
