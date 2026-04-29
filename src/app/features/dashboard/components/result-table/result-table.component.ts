import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TranslateModule } from '@ngx-translate/core';

import type { CategoryLoadRow } from '../../../../core/services/load-dashboard.service';
import { TableRowThemeDirective } from '../../../../core/directives/table-row-theme.directive';

@Component({
  selector: 'app-result-table',
  standalone: true,
  imports: [CommonModule, TableModule, TranslateModule, TableRowThemeDirective],
  templateUrl: './result-table.component.html',
  styleUrl: './result-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultTableComponent {
  private _rows: CategoryLoadRow[] = [];

  @Input({ required: true })
  set rows(value: readonly CategoryLoadRow[]) {
    this._rows = [...value];
  }
  get rows(): CategoryLoadRow[] {
    return this._rows;
  }

  toPercent(v: number): number {
    return Math.round(Math.max(0, Math.min(1, v)) * 100);
  }
}

