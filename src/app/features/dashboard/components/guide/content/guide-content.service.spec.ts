import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Subject } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

import { GuideContentService } from './guide-content.service';

const enDto = {
  input: {
    welcome: 'Welcome input',
    quickReplies: [{ id: 'period-picker', label: 'Pick a period?', answer: 'Use the date picker.' }],
  },
  result: {
    welcome: 'Welcome result',
    quickReplies: [{ id: 'stats-bar', label: 'Stats?', answer: 'See the stats bar.' }],
  },
};

const frDto = {
  input: {
    welcome: 'Bonjour saisie',
    quickReplies: [{ id: 'period-picker', label: 'Choisir une période ?', answer: 'Utilisez le sélecteur.' }],
  },
  result: {
    welcome: 'Bonjour résultat',
    quickReplies: [],
  },
};

function createTranslateStub(lang: string) {
  return {
    currentLang: lang,
    getCurrentLang: () => lang,
    getFallbackLang: () => 'fr',
    onLangChange: new Subject<{ lang: string }>(),
  };
}

describe('GuideContentService', () => {
  let service: GuideContentService;
  let httpMock: HttpTestingController;

  afterEach(() => {
    httpMock.verify();
  });

  it('maps HTTP JSON into faq entries for the active screen', () => {
    TestBed.configureTestingModule({
      providers: [
        GuideContentService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TranslateService, useValue: createTranslateStub('en') },
      ],
    });

    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(GuideContentService);

    httpMock.expectOne('./assets/guide/en.json').flush(enDto);

    expect(service.faqEntriesForScreen('input')).toEqual([
      { id: 'period-picker', question: 'Pick a period?', answer: 'Use the date picker.' },
    ]);
    expect(service.faqEntriesForScreen('result')).toEqual([
      { id: 'stats-bar', question: 'Stats?', answer: 'See the stats bar.' },
    ]);
    expect(service.findFaqEntry('period-picker')?.answer).toBe('Use the date picker.');
  });

  it('falls back to fr when the requested locale file fails', () => {
    TestBed.configureTestingModule({
      providers: [
        GuideContentService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TranslateService, useValue: createTranslateStub('en') },
      ],
    });

    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(GuideContentService);

    httpMock.expectOne('./assets/guide/en.json').error(new ProgressEvent('error'));
    httpMock.expectOne('./assets/guide/fr.json').flush(frDto);

    expect(service.faqEntriesForScreen('input')[0]?.question).toBe('Choisir une période ?');
  });

  it('exposes null content when fr fallback also fails', () => {
    TestBed.configureTestingModule({
      providers: [
        GuideContentService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TranslateService, useValue: createTranslateStub('fr') },
      ],
    });

    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(GuideContentService);

    httpMock.expectOne('./assets/guide/fr.json').error(new ProgressEvent('error'));

    expect(service.faqEntriesForScreen('input')).toEqual([]);
    expect(service.findFaqEntry('period-picker')).toBeUndefined();
  });

  it('reloads content when the active language changes', () => {
    const translate = createTranslateStub('fr');

    TestBed.configureTestingModule({
      providers: [
        GuideContentService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TranslateService, useValue: translate },
      ],
    });

    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(GuideContentService);

    httpMock.expectOne('./assets/guide/fr.json').flush(frDto);
    translate.onLangChange.next({ lang: 'en' });
    httpMock.expectOne('./assets/guide/en.json').flush(enDto);

    expect(service.faqEntriesForScreen('input')[0]?.question).toBe('Pick a period?');
  });

  it('whitelists unsupported languages to fr before HTTP', () => {
    TestBed.configureTestingModule({
      providers: [
        GuideContentService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TranslateService, useValue: createTranslateStub('de') },
      ],
    });

    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(GuideContentService);

    httpMock.expectOne('./assets/guide/fr.json').flush(frDto);

    expect(service.faqEntriesForScreen('input')[0]?.question).toBe('Choisir une période ?');
  });

  it('cancels in-flight HTTP when language changes rapidly', () => {
    const translate = createTranslateStub('fr');

    TestBed.configureTestingModule({
      providers: [
        GuideContentService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TranslateService, useValue: translate },
      ],
    });

    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(GuideContentService);

    const frRequest = httpMock.expectOne('./assets/guide/fr.json');
    translate.onLangChange.next({ lang: 'en' });
    httpMock.expectOne('./assets/guide/en.json').flush(enDto);

    expect(service.faqEntriesForScreen('input')[0]?.question).toBe('Pick a period?');
    expect(frRequest.cancelled).toBe(true);
  });
});
