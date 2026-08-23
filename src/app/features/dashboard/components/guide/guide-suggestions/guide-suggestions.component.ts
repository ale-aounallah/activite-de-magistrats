import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TranslateModule } from '@ngx-translate/core';

import type { GuideFaqEntry } from '../models/guide.models';

@Component({
  selector: 'app-guide-suggestions',
  standalone: true,
  imports: [ButtonModule, TranslateModule],
  templateUrl: './guide-suggestions.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuideSuggestionsComponent {
  @Input({ required: true }) suggestions: readonly GuideFaqEntry[] = [];
  @Output() readonly pick = new EventEmitter<string>();
}
