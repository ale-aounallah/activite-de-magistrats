import { DestroyRef, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, merge, Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';

import type {
  GuideContent,
  GuideFaqEntry,
  GuideScreen,
} from '../models/guide.models';

interface GuideFaqDto {
  id: string;
  label: string;
  answer: string;
}

interface GuideSectionDto {
  welcome: string;
  quickReplies: GuideFaqDto[];
}

interface GuideContentDto {
  input: GuideSectionDto;
  result: GuideSectionDto;
}

const SUPPORTED_GUIDE_LANGS = ['fr', 'en'] as const;
type SupportedGuideLang = (typeof SUPPORTED_GUIDE_LANGS)[number];

function whitelistGuideLang(lang: string | null | undefined): SupportedGuideLang {
  return lang === 'en' ? 'en' : 'fr';
}

function mapSection(dto: GuideSectionDto) {
  return {
    welcome: dto.welcome,
    quickReplies: dto.quickReplies.map(
      (entry): GuideFaqEntry => ({
        id: entry.id,
        question: entry.label,
        answer: entry.answer,
      }),
    ),
  };
}

function mapContent(dto: GuideContentDto): GuideContent {
  return {
    input: mapSection(dto.input),
    result: mapSection(dto.result),
  };
}

function faqEntriesFromContent(
  content: GuideContent | null,
  screen: GuideScreen,
): readonly GuideFaqEntry[] {
  if (!content) {
    return [];
  }

  if (screen === 'input') {
    return content.input.quickReplies;
  }
  if (screen === 'result') {
    return content.result.quickReplies;
  }

  return [...content.input.quickReplies, ...content.result.quickReplies];
}

@Injectable()
export class GuideContentService {
  private readonly contentSubject = new BehaviorSubject<GuideContent | null>(null);

  readonly content$ = this.contentSubject.asObservable();

  constructor(
    private readonly http: HttpClient,
    private readonly translate: TranslateService,
    private readonly destroyRef: DestroyRef,
  ) {
    merge(
      of(this.resolveInitialLang()),
      this.translate.onLangChange.pipe(
        map(({ lang }) => whitelistGuideLang(lang)),
      ),
    )
      .pipe(
        switchMap((lang) => this.fetchContent(lang)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((content) => this.contentSubject.next(content));
  }

  faqEntriesForScreen(screen: GuideScreen): readonly GuideFaqEntry[] {
    return faqEntriesFromContent(this.contentSubject.value, screen);
  }

  findFaqEntry(id: string): GuideFaqEntry | undefined {
    const content = this.contentSubject.value;
    if (!content) {
      return undefined;
    }

    return [...content.input.quickReplies, ...content.result.quickReplies].find(
      (entry) => entry.id === id,
    );
  }

  private resolveInitialLang(): SupportedGuideLang {
    const raw =
      this.translate.getCurrentLang?.() ??
      this.translate.currentLang ??
      this.translate.getFallbackLang?.() ??
      'fr';

    return whitelistGuideLang(raw);
  }

  private fetchContent(lang: SupportedGuideLang): Observable<GuideContent | null> {
    return this.http.get<GuideContentDto>(`./assets/guide/${lang}.json`).pipe(
      map(mapContent),
      catchError(() => {
        if (lang !== 'fr') {
          return this.fetchContent('fr');
        }
        return of(null);
      }),
    );
  }
}
