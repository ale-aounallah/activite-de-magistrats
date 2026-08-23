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
import { GuideShellComponent } from './components/guide/guide-shell/guide-shell.component';
import { resolveGuideContextFromSnapshot } from './components/guide/guide-context.util';
import type { GuideContext } from './components/guide/models/guide.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, ToolbarModule, PeriodPickerComponent, GuideShellComponent, TranslateModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  defaultPeriod: Period = this.buildDefaultPeriod();
  showPeriodPicker = true;
  guideContext: GuideContext | null = null;

  constructor(
    private readonly period: PeriodSelectionService,
    private readonly router: Router,
    private readonly destroyRef: DestroyRef,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.syncRouteDerivedState();

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.syncRouteDerivedState();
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

  private syncRouteDerivedState(): void {
    const previousContext = this.guideContext;
    const ctx = resolveGuideContextFromSnapshot(this.router.routerState.snapshot.root);
    const nextShowPeriodPicker = ctx === 'input';
    let changed = false;

    if (ctx !== this.guideContext) {
      this.guideContext = ctx;
      changed = true;
    }

    if (nextShowPeriodPicker !== this.showPeriodPicker) {
      this.showPeriodPicker = nextShowPeriodPicker;
      changed = true;
    }

    if (ctx === 'input' && previousContext !== 'input') {
      this.defaultPeriod = this.buildDefaultPeriod();
      this.period.setSelectedPeriod(this.defaultPeriod);
    }

    if (changed) {
      this.cdr.markForCheck();
    }
  }
}

