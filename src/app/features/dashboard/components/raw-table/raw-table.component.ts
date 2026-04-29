import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TableModule } from 'primeng/table';
import { TranslateModule } from '@ngx-translate/core';
import type { AssignmentRow } from '../../../../core/services/load-dashboard.service';
import { TableRowThemeDirective } from '../../../../core/directives/table-row-theme.directive';

@Component({
  selector: 'app-raw-table',
  standalone: true,
  imports: [TableModule, TranslateModule, TableRowThemeDirective],
  templateUrl: './raw-table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RawTableComponent {
  private _rows: AssignmentRow[] = [];

  @Input({ required: true })
  set rows(value: readonly AssignmentRow[]) {
    this._rows = [...value];
  }
  get rows(): AssignmentRow[] {
    return this._rows;
  }

  toPercent(etp: number): number {
    const v = Math.max(0, Math.min(1, etp));
    return Math.round(v * 100);
  }

  isOkTotal(allocatedPeakEtp: number): boolean {
    return allocatedPeakEtp <= 1.0001;
  }

  formatEtp(value: unknown): string {
    const n = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(n)) return '';
    return n.toFixed(1);
  }

  initials(firstName: string, lastName: string): string {
    const f = (firstName ?? '').trim().slice(0, 1).toUpperCase();
    const l = (lastName ?? '').trim().slice(0, 1).toUpperCase();
    return `${f}${l}` || '?';
  }
}

