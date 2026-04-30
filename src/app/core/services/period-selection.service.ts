import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import type { Period } from '../models/load.models';
import { toUtcDateOnlyFromLocal } from '../domain/date.utils';

@Injectable({ providedIn: 'root' })
export class PeriodSelectionService {
  private readonly selectedPeriodSubject = new BehaviorSubject<Period | null>({
    start: toUtcDateOnlyFromLocal(new Date('2024-01-01')),
    end: toUtcDateOnlyFromLocal(new Date('2024-03-31')),
  });

  readonly selectedPeriod$ = this.selectedPeriodSubject.asObservable();

  getSelectedPeriod(): Period | null {
    return this.selectedPeriodSubject.value;
  }

  setSelectedPeriod(period: Period): void {
    this.selectedPeriodSubject.next({
      start: toUtcDateOnlyFromLocal(period.start),
      end: toUtcDateOnlyFromLocal(period.end),
    });
  }
}

