import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { TranslateModule } from '@ngx-translate/core';

import type { Period } from '../../../../core/models/load.models';
import { businessDaysInclusive, toUtcDateOnlyFromLocal } from '../../../../core/domain/date.utils';

@Component({
  selector: 'app-period-picker',
  standalone: true,
  imports: [FormsModule, DatePickerModule, ButtonModule, TranslateModule],
  templateUrl: './period-picker.component.html',
  styleUrl: './period-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PeriodPickerComponent {
  @Input()
  set defaultPeriod(value: Period | null) {
    this._defaultPeriod = value;
    this.applyDefaultPeriod();
  }
  get defaultPeriod(): Period | null {
    return this._defaultPeriod;
  }
  @Output() periodSelected = new EventEmitter<{ start: Date; end: Date }>();

  today = new Date();
  periodRange: Date[] | null = null;
  private _defaultPeriod: Period | null = null;

  private applyDefaultPeriod(): void {
    if (!this.defaultPeriod) return;
    this.periodRange = [new Date(this.defaultPeriod.start), new Date(this.defaultPeriod.end)];
  }

  businessDaysInSelection(): number | null {
    if (
      !Array.isArray(this.periodRange) ||
      this.periodRange.length !== 2 ||
      !(this.periodRange[0] instanceof Date) ||
      !(this.periodRange[1] instanceof Date)
    ) {
      return null;
    }

    const [start, end] = this.periodRange as [Date, Date];
    const s = toUtcDateOnlyFromLocal(start);
    const e = toUtcDateOnlyFromLocal(end);
    return businessDaysInclusive(s, e);
  }

  canCompute(): boolean {
    const days = this.businessDaysInSelection();
    return typeof days === 'number' && days > 0;
  }

  emitPeriod(): void {
    if (!this.canCompute()) return;
    const [start, end] = this.periodRange as [Date, Date];
    this.periodSelected.emit({
      start: toUtcDateOnlyFromLocal(start),
      end: toUtcDateOnlyFromLocal(end),
    });
  }
}

