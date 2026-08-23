import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { TranslateLoader, TranslateModule, type TranslationObject } from '@ngx-translate/core';
import { Table } from 'primeng/table';
import { Observable, of } from 'rxjs';

import type { AssignmentRow } from '../../../../core/services/load-dashboard.service';
import type { Assignment, Category, Magistrate } from '../../../../core/models/load.models';
import {
  RawTableComponent,
  VIRTUAL_SCROLL_ITEM_SIZE,
  VIRTUAL_SCROLL_THRESHOLD,
} from './raw-table.component';



class EmptyTranslateLoader implements TranslateLoader {

  getTranslation(_lang: string): Observable<TranslationObject> {

    return of({});

  }

}



const sampleMagistrate: Magistrate = {

  id: 'jd',

  firstName: 'Jean',

  lastName: 'Dupont',

  isPolyvalent: false,

};



const sampleCategory: Category = {

  id: 'penal',

  label: 'Pénal',

  color: '#ef4444',

};



const sampleAssignment: Assignment = {

  id: 'a1',

  magistrateId: 'jd',

  categoryId: 'penal',

  contentieux: 'Correctionnel',

  etp: 0.5,

  dateStart: '2024-01-01',

  dateEnd: '2024-01-31',

};



function makeAssignmentRow(index: number, magistrateId = `mag-${Math.floor(index / 3)}`): AssignmentRow {

  return {

    magistrateId,

    magistrate: { ...sampleMagistrate, id: magistrateId, lastName: `Nom${magistrateId}` },

    category: sampleCategory,

    contentieux: `Contentieux ${index}`,

    periodLabel: '01/01/2024 → 31/01/2024',

    businessDays: 20,

    etp: 0.5,

    allocatedPeakEtp: 0.8,

    totalEtpForMagistrate: 0.8,

    isOverAllocated: false,

    assignment: { ...sampleAssignment, id: `a-${index}`, magistrateId },

  };

}



function makeRows(count: number): AssignmentRow[] {

  return Array.from({ length: count }, (_, i) => makeAssignmentRow(i));

}



describe('RawTableComponent', () => {

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [

        RawTableComponent,

        TranslateModule.forRoot({

          loader: { provide: TranslateLoader, useClass: EmptyTranslateLoader },

        }),

      ],

    }).compileComponents();

  });



  it('exposes ADR-013 threshold constants', () => {

    expect(VIRTUAL_SCROLL_THRESHOLD).toBe(50);

    expect(VIRTUAL_SCROLL_ITEM_SIZE).toBe(52);

  });



  it('uses rowspan mode at and below threshold (49 and 50 rows)', () => {

    const fixture = TestBed.createComponent(RawTableComponent);

    const component = fixture.componentInstance;



    component.rows = makeRows(49);

    expect(component.useVirtualScroll).toBe(false);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.affectations-table--virtual')).toBeNull();

    expect(fixture.nativeElement.querySelector('[rowspan]')).not.toBeNull();



    component.rows = makeRows(50);

    expect(component.useVirtualScroll).toBe(false);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.affectations-table--virtual')).toBeNull();

    expect(fixture.nativeElement.querySelector('[rowspan]')).not.toBeNull();

  });



  it('switches to virtual scroll with inlined magistrate headers above threshold (51 rows)', () => {
    const fixture = TestBed.createComponent(RawTableComponent);
    const component = fixture.componentInstance;

    component.rows = makeRows(51);
    expect(component.useVirtualScroll).toBe(true);
    expect(component.virtualItems.filter((item) => item.type === 'header').length).toBeGreaterThan(0);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.affectations-table--virtual')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('[rowspan]')).toBeNull();

    const table = fixture.debugElement.query(By.directive(Table)).componentInstance as Table;
    expect(table.virtualScroll).toBe(true);
    expect(table.virtualScrollItemSize).toBe(VIRTUAL_SCROLL_ITEM_SIZE);
    expect(table.rowGroupMode).toBeUndefined();
  });



  it('binds virtualScrollItemSize on large datasets', () => {

    const fixture = TestBed.createComponent(RawTableComponent);

    fixture.componentInstance.rows = makeRows(51);

    fixture.detectChanges();



    const tableHost = fixture.nativeElement.querySelector('p-table') as HTMLElement & {

      virtualScrollItemSize?: number;

    };

    expect(tableHost).not.toBeNull();

    expect(fixture.componentInstance.virtualScrollItemSize).toBe(VIRTUAL_SCROLL_ITEM_SIZE);

  });

});

