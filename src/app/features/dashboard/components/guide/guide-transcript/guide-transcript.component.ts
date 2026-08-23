import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import type { GuideTurn } from '../models/guide.models';

@Component({
  selector: 'app-guide-transcript',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './guide-transcript.component.html',
  styleUrl: './guide-transcript.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuideTranscriptComponent {
  @Input({ required: true }) turns: readonly GuideTurn[] = [];
}
