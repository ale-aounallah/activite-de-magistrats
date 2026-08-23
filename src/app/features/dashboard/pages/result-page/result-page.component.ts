import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
} from '@angular/core';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ChartModule } from 'primeng/chart';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslateModule } from '@ngx-translate/core';

import { LoadDashboardService } from '../../../../core/services/load-dashboard.service';
import { PeriodSelectionService } from '../../../../core/services/period-selection.service';
import { StatsBarComponent } from '../../components/stats-bar/stats-bar.component';
import { ResultTableComponent } from '../../components/result-table/result-table.component';
import { RawTableComponent } from '../../components/raw-table/raw-table.component';

@Component({
  selector: 'app-result-page',
  standalone: true,
  imports: [
    CardModule,
    ButtonModule,
    ChartModule,
    StatsBarComponent,
    ResultTableComponent,
    RawTableComponent,
    TranslateModule,
  ],
  templateUrl: './result-page.component.html',
  styleUrl: './result-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultPageComponent {
  result: ReturnType<LoadDashboardService['compute']> | null = null;
  selectedPeriodLabel = '';
  categoriesHint = '';
  chartData: any = {};
  chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { min: 0, max: 1.2, ticks: { stepSize: 0.2 }, grid: { color: '#f3f4f6' } },
      x: { grid: { display: false } },
    },
  };

  constructor(
    private readonly period: PeriodSelectionService,
    private readonly dashboard: LoadDashboardService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef,
    destroyRef: DestroyRef,
  ) {
    this.period.selectedPeriod$.pipe(takeUntilDestroyed(destroyRef)).subscribe((p) => {
      if (!p) {
        this.router.navigate(['/dashboard/input']);
        return;
      }
      this.selectedPeriodLabel = `${this.formatDate(p.start)} → ${this.formatDate(p.end)}`;
      const r = this.dashboard.compute(p);
      this.applyResult(r);
      this.cdr.markForCheck();
    });
  }

  back(): void {
    this.router.navigate(['/dashboard/input']);
  }

  private applyResult(r: ReturnType<LoadDashboardService['compute']>): void {
    this.result = r;
    this.categoriesHint = this.buildCategoriesHint(r.loadsByCategory.map((x) => x.category.label));
    this.chartData = {
      labels: r.loadsByCategory.map((row) => row.category.label),
      datasets: [
        {
          data: r.loadsByCategory.map((row) => row.averageLoad),
          backgroundColor: r.loadsByCategory.map((row) => `${row.category.color}aa`),
          borderColor: r.loadsByCategory.map((row) => row.category.color),
          borderWidth: 2,
          borderRadius: 6,
        },
      ],
    };
  }

  private buildCategoriesHint(labels: readonly string[]): string {
    const clean = labels.map((s) => (s ?? '').trim()).filter((s) => s.length > 0);
    if (clean.length === 0) return '';
    const max = 3;
    const shown = clean.slice(0, max).join(', ');
    const remaining = clean.length - max;
    return remaining > 0 ? `${shown} +${remaining}` : shown;
  }

  private formatDate(d: Date): string {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = String(d.getFullYear());
    return `${dd}/${mm}/${yyyy}`;
  }
}
