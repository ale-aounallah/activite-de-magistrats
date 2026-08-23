import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TranslateModule } from '@ngx-translate/core';

import type {
  AssignmentRow,
  CategoryLoadRow,
  DashboardStats,
} from '../../../../core/services/load-dashboard.service';

@Component({
  selector: 'app-stats-bar',
  standalone: true,
  imports: [CommonModule, CardModule, TranslateModule],
  templateUrl: './stats-bar.component.html',
  styleUrl: './stats-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsBarComponent {
  @Input({ required: true }) stats!: DashboardStats;
  @Input() categoriesHint = '';
  @Input() assignments: readonly AssignmentRow[] = [];
  @Input() loadsByCategory: readonly CategoryLoadRow[] = [];

  topAssignmentCategories(limit = 4): Array<{ label: string; color: string; count: number }> {
    const map = new Map<string, { label: string; color: string; count: number }>();
    for (const row of this.assignments) {
      const id = row.category.id;
      const current = map.get(id) ?? { label: row.category.label, color: row.category.color, count: 0 };
      current.count += 1;
      map.set(id, current);
    }
    return [...map.values()].sort((a, b) => b.count - a.count).slice(0, limit);
  }

  assignmentTags(limit = 6): Array<{ label: string; color: string; count: number }> {
    return this.topAssignmentCategories(limit);
  }

  categoryTags(): Array<{ label: string; color: string }> {
    return (this.loadsByCategory ?? []).map((r) => ({
      label: r.category.label,
      color: r.category.color,
    }));
  }

  private hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    const raw = (hex ?? '').trim().replace('#', '');
    const v =
      raw.length === 3
        ? raw
            .split('')
            .map((c) => c + c)
            .join('')
        : raw;
    if (!/^[0-9a-fA-F]{6}$/.test(v)) return null;
    const n = Number.parseInt(v, 16);
    // eslint-disable-next-line no-bitwise
    const r = (n >> 16) & 255;
    // eslint-disable-next-line no-bitwise
    const g = (n >> 8) & 255;
    // eslint-disable-next-line no-bitwise
    const b = n & 255;
    return { r, g, b };
  }

  tagNgStyle(color: string): Record<string, string> {
    const rgb = this.hexToRgb(color);
    if (!rgb) return {};
    const { r, g, b } = rgb;
    return {
      backgroundColor: `rgba(${r}, ${g}, ${b}, 0.12)`,
      borderColor: `rgba(${r}, ${g}, ${b}, 0.35)`,
      color: '#0f172a',
    };
  }

  tagDotNgStyle(color: string): Record<string, string> {
    const rgb = this.hexToRgb(color);
    if (!rgb) return {};
    const { r, g, b } = rgb;
    return { backgroundColor: `rgb(${r}, ${g}, ${b})` };
  }

  tagCountNgStyle(color: string): Record<string, string> {
    const rgb = this.hexToRgb(color);
    if (!rgb) return {};
    const { r, g, b } = rgb;
    return {
      backgroundColor: `rgba(${r}, ${g}, ${b}, 0.14)`,
      borderColor: `rgba(${r}, ${g}, ${b}, 0.28)`,
    };
  }

  globalGaugePct(): number {
    const v = this.stats?.globalAverageLoad;
    if (typeof v !== 'number' || !Number.isFinite(v)) return 0;
    return Math.round(Math.max(0, Math.min(1.2, v)) * 100);
  }
}

