import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TableModule } from 'primeng/table';
import { TranslateModule } from '@ngx-translate/core';
import type { AssignmentRow } from '../../../../core/services/load-dashboard.service';
import { TableRowThemeDirective } from '../../../../core/directives/table-row-theme.directive';

/** ADR-013: switch to virtual scroll above this row count. */
export const VIRTUAL_SCROLL_THRESHOLD = 50;

/**
 * PrimeNG virtual scroller item height (px).
 * Tuned to single-line assignment rows; inlined magistrate headers use the same height.
 */
export const VIRTUAL_SCROLL_ITEM_SIZE = 52;

/** Flat virtual-scroll row: PrimeNG does not render `groupheader` with virtualScroll enabled. */
export type VirtualTableItem = {
  virtualKey: string;
  type: 'header' | 'data';
  row: AssignmentRow;
};

@Component({
  selector: 'app-raw-table',
  standalone: true,
  imports: [TableModule, TranslateModule, TableRowThemeDirective],
  templateUrl: './raw-table.component.html',
  styleUrl: './raw-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RawTableComponent {
  readonly virtualScrollItemSize = VIRTUAL_SCROLL_ITEM_SIZE;

  private _rows: AssignmentRow[] = [];
  virtualItems: VirtualTableItem[] = [];

  @Input({ required: true })
  set rows(value: readonly AssignmentRow[]) {
    this._rows = [...value];
    this.virtualItems = this.buildVirtualItems(this._rows);
  }
  get rows(): AssignmentRow[] {
    return this._rows;
  }

  get useVirtualScroll(): boolean {
    return this._rows.length > VIRTUAL_SCROLL_THRESHOLD;
  }

  private buildVirtualItems(rows: AssignmentRow[]): VirtualTableItem[] {
    if (rows.length <= VIRTUAL_SCROLL_THRESHOLD) {
      return [];
    }

    const items: VirtualTableItem[] = [];
    let lastMagistrateId: string | null = null;

    for (const row of rows) {
      if (row.magistrateId !== lastMagistrateId) {
        items.push({
          virtualKey: `header-${row.magistrateId}`,
          type: 'header',
          row,
        });
        lastMagistrateId = row.magistrateId;
      }

      items.push({
        virtualKey: `data-${row.assignment.id}`,
        type: 'data',
        row,
      });
    }

    return items;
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
