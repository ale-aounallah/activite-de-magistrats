import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import { TranslateModule } from '@ngx-translate/core';
import { combineLatest, map } from 'rxjs';
import type { Observable } from 'rxjs';

import { GuideContentService } from '../content/guide-content.service';
import type { GuideFaqEntry, GuideScreen, GuideSessionState } from '../models/guide.models';
import { GuideComposerComponent } from '../guide-composer/guide-composer.component';
import { GuideSessionStore } from '../session/guide-session.store';
import { GuideSuggestionsComponent } from '../guide-suggestions/guide-suggestions.component';
import { GuideTranscriptComponent } from '../guide-transcript/guide-transcript.component';

@Component({
  selector: 'app-guide-shell',
  standalone: true,
  imports: [
    AsyncPipe,
    ButtonModule,
    DrawerModule,
    TranslateModule,
    GuideTranscriptComponent,
    GuideSuggestionsComponent,
    GuideComposerComponent,
  ],
  providers: [GuideContentService, GuideSessionStore],
  templateUrl: './guide-shell.component.html',
  styleUrl: './guide-shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuideShellComponent implements OnChanges {
  @Input({ required: true }) screen!: GuideScreen;

  readonly state$: Observable<GuideSessionState>;
  readonly suggestions$: Observable<readonly GuideFaqEntry[]>;

  constructor(
    private readonly session: GuideSessionStore,
    private readonly content: GuideContentService,
  ) {
    this.state$ = this.session.state$;
    this.suggestions$ = combineLatest([this.session.state$, this.content.content$]).pipe(
      map(([state]) => this.content.faqEntriesForScreen(state.screen)),
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['screen']) {
      this.session.setScreen(this.screen);
    }
  }

  openDrawer(): void {
    this.session.setDrawerOpen(true);
  }

  onDrawerVisibleChange(visible: boolean): void {
    this.session.setDrawerOpen(visible);
  }

  onSuggestionPick(faqId: string): void {
    this.session.selectFaq(faqId);
  }

  onFaqQuery(rawQuery: string): void {
    const query = rawQuery.trim().toLowerCase();
    if (!query) {
      return;
    }

    const candidates = this.content.faqEntriesForScreen(this.session.snapshot.screen);
    const match = candidates.find((entry) => {
      const label = entry.question.toLowerCase();
      return label.includes(query) || query.includes(label.slice(0, Math.min(label.length, 16)));
    });

    if (match) {
      this.session.selectFaq(match.id);
      return;
    }

    this.session.appendVisitorRawText(rawQuery);
    this.session.appendFallbackAnswer();
  }
}
