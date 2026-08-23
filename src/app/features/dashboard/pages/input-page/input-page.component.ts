import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TranslateModule } from '@ngx-translate/core';

import {
  LoadDashboardService,
  type AssignmentRow,
} from '../../../../core/services/load-dashboard.service';
import { RawTableComponent } from '../../components/raw-table/raw-table.component';

@Component({
  selector: 'app-input-page',
  standalone: true,
  imports: [CardModule, RawTableComponent, TranslateModule],
  templateUrl: './input-page.component.html',
  styleUrl: './input-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputPageComponent {
  rows: AssignmentRow[] = [];
  magistratesCount = 0;
  assignmentsCount = 0;

  constructor(private readonly dashboard: LoadDashboardService) {
    this.magistratesCount = this.dashboard.getMagistrates().length;
    this.rows = this.dashboard.buildAssignmentRows(null);
    this.assignmentsCount = this.rows.length;
  }
}
