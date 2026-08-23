import { TestBed } from '@angular/core/testing';
import { TranslateLoader, TranslateModule, type TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';

import { GuideComposerComponent } from './guide-composer.component';

class EmptyTranslateLoader implements TranslateLoader {
  getTranslation(_lang: string): Observable<TranslationObject> {
    return of({});
  }
}

describe('GuideComposerComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        GuideComposerComponent,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: EmptyTranslateLoader },
        }),
      ],
    }).compileComponents();
  });

  it('emits trimmed faqQuery and clears the draft on submit', () => {
    const fixture = TestBed.createComponent(GuideComposerComponent);
    const component = fixture.componentInstance;
    const emitted: string[] = [];
    component.faqQuery.subscribe((query) => emitted.push(query));

    component.draft = '  Comment choisir une période ?  ';
    component.submit();

    expect(emitted).toEqual(['Comment choisir une période ?']);
    expect(component.draft).toBe('');
  });

  it('does not emit when disabled or draft is blank', () => {
    const fixture = TestBed.createComponent(GuideComposerComponent);
    const component = fixture.componentInstance;
    const emitted: string[] = [];
    component.faqQuery.subscribe((query) => emitted.push(query));

    component.disabled = true;
    component.draft = 'Question';
    component.submit();

    component.disabled = false;
    component.draft = '   ';
    component.submit();

    expect(emitted).toEqual([]);
    expect(component.draft).toBe('   ');
  });
});
