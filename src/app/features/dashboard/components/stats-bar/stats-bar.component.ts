import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TranslateModule } from '@ngx-translate/core';

import type { DashboardStats } from '../../../../core/services/load-dashboard.service';

@Component({
  selector: 'app-stats-bar',
  standalone: true,
  imports: [CommonModule, CardModule, TranslateModule],
  templateUrl: './stats-bar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsBarComponent {
  @Input({ required: true }) stats!: DashboardStats;
  @Input() categoriesHint = '';
}

