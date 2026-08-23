import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TranslateLoader, TranslateModule, TranslateService, type TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { vi } from 'vitest';

import { GuideContentService } from '../content/guide-content.service';
import { GuideShellComponent } from './guide-shell.component';
import { GuideSessionStore } from '../session/guide-session.store';

class EmptyTranslateLoader implements TranslateLoader {
  getTranslation(_lang: string): Observable<TranslationObject> {
    return of({});
  }
}

const frDto = {
  input: {
    welcome: 'Bonjour saisie',
    quickReplies: [
      { id: 'period-picker', label: 'Comment choisir une période ?', answer: 'Utilisez le sélecteur.' },
    ],
  },
  result: {
    welcome: 'Bonjour résultat',
    quickReplies: [],
  },
};

describe('GuideShellComponent', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        GuideShellComponent,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: EmptyTranslateLoader },
        }),
      ],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    TestBed.inject(TranslateService).use('fr');
  });

  afterEach(() => {
    httpMock.verify();
  });

  function createComponent(screen: 'input' | 'result' = 'input') {
    const fixture = TestBed.createComponent(GuideShellComponent);
    fixture.componentRef.setInput('screen', screen);
    fixture.detectChanges();
    httpMock.expectOne('./assets/guide/fr.json').flush(frDto);
    fixture.detectChanges();
    return fixture;
  }

  it('selects an FAQ when a quick reply is picked', () => {
    const fixture = createComponent('input');
    const session = fixture.debugElement.injector.get(GuideSessionStore);
    const selectFaq = vi.spyOn(session, 'selectFaq');

    fixture.componentInstance.onSuggestionPick('period-picker');

    expect(selectFaq).toHaveBeenCalledWith('period-picker');
  });

  it('matches composer queries against screen quick replies', () => {
    const fixture = createComponent('input');
    const session = fixture.debugElement.injector.get(GuideSessionStore);
    const selectFaq = vi.spyOn(session, 'selectFaq');
    const appendVisitorRawText = vi.spyOn(session, 'appendVisitorRawText');
    const appendFallbackAnswer = vi.spyOn(session, 'appendFallbackAnswer');

    fixture.componentInstance.onFaqQuery('choisir une période');

    expect(selectFaq).toHaveBeenCalledWith('period-picker');
    expect(appendVisitorRawText).not.toHaveBeenCalled();
    expect(appendFallbackAnswer).not.toHaveBeenCalled();
  });

  it('falls back when the composer query does not match quick replies', () => {
    const fixture = createComponent('input');
    const session = fixture.debugElement.injector.get(GuideSessionStore);
    const selectFaq = vi.spyOn(session, 'selectFaq');
    const appendVisitorRawText = vi.spyOn(session, 'appendVisitorRawText');
    const appendFallbackAnswer = vi.spyOn(session, 'appendFallbackAnswer');

    fixture.componentInstance.onFaqQuery('  question inconnue  ');

    expect(selectFaq).not.toHaveBeenCalled();
    expect(appendVisitorRawText).toHaveBeenCalledWith('  question inconnue  ');
    expect(appendFallbackAnswer).toHaveBeenCalled();
  });

  it('exposes screen-specific quick replies through suggestions$', async () => {
    const fixture = createComponent('input');
    const component = fixture.componentInstance;

    const inputSuggestions = await new Promise((resolve) => {
      component.suggestions$.subscribe((entries) => resolve(entries));
    });

    expect(inputSuggestions).toEqual([
      {
        id: 'period-picker',
        question: 'Comment choisir une période ?',
        answer: 'Utilisez le sélecteur.',
      },
    ]);
  });
});
