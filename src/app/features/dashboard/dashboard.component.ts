import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  OnInit,
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { ToolbarModule } from 'primeng/toolbar';
import { filter } from 'rxjs/operators';
import { TranslateModule } from '@ngx-translate/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import type { Period } from '../../core/models/load.models';
import { PeriodSelectionService } from '../../core/services/period-selection.service';
import { PeriodPickerComponent } from './components/period-picker/period-picker.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, ToolbarModule, PeriodPickerComponent, TranslateModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  defaultPeriod: Period = this.buildDefaultPeriod();
  showPeriodPicker = true;

  constructor(
    private readonly period: PeriodSelectionService,
    private readonly router: Router,
    private readonly destroyRef: DestroyRef,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.updateToolbarVisibility(this.router.url);

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((e) => {
        this.updateToolbarVisibility(e.urlAfterRedirects);
        if (e.urlAfterRedirects.includes('/input')) {
          this.defaultPeriod = this.buildDefaultPeriod();
          this.period.setSelectedPeriod(this.defaultPeriod);
        }
      });
  }

  onPeriodSelected(period: Period): void {
    const normalized: Period =
      period.start <= period.end ? period : { start: period.end, end: period.start };

    this.period.setSelectedPeriod(normalized);
    this.router.navigate(['/dashboard/result']);
  }

  private buildDefaultPeriod(): Period {
    const today = new Date();
    return {
      start: new Date(today.getFullYear(), 0, 1),
      end: today,
    };
  }

  private updateToolbarVisibility(url: string): void {
    // Calendrier + bouton uniquement sur la page INPUT.
    // (On laisse le composant dans le DOM et on le masque via CSS pour éviter
    // les soucis de projection/change detection avec la toolbar PrimeNG.)
    const next = url.includes('/dashboard/input');
    if (next !== this.showPeriodPicker) {
      this.showPeriodPicker = next;
      this.cdr.markForCheck();
    }
  }
}

