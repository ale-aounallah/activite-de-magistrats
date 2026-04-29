import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import type { Period } from '../models/load.models';

@Injectable({ providedIn: 'root' })
export class PeriodSelectionService {
  private toUtcDateOnlyFromLocal(d: Date): Date {
    return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  }

  private readonly selectedPeriodSubject = new BehaviorSubject<Period | null>({
    start: this.toUtcDateOnlyFromLocal(new Date('2024-01-01')),
    end: this.toUtcDateOnlyFromLocal(new Date('2024-03-31')),
  });

  readonly selectedPeriod$ = this.selectedPeriodSubject.asObservable();

  getSelectedPeriod(): Period | null {
    return this.selectedPeriodSubject.value;
  }

  setSelectedPeriod(period: Period): void {
    this.selectedPeriodSubject.next({
      start: this.toUtcDateOnlyFromLocal(period.start),
      end: this.toUtcDateOnlyFromLocal(period.end),
    });
  }
}

