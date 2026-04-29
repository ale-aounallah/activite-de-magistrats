import { computeAverageLoadByCategory } from './compute-average-load-by-category';
import type { Assignment } from '../models/load.models';

/**
 * Tests ciblés sur la fonction pure (pas d’Angular ici).
 *
 * Choix : une affectation « pleine » sur jours ouvrés pour vérifier le ratio ETP×jours / jours ;
 * aucune donnée (liste vide) sur une période valide ; hors fenêtre ; période inversée ;
 * deux catégories pour l’agrégation par categoryId.
 */
describe('computeAverageLoadByCategory', () => {
  const base = (overrides: Partial<Assignment>): Assignment => ({
    id: 'a1',
    magistrateId: 'm1',
    categoryId: 'civil',
    contentieux: 'test',
    etp: 1,
    dateStart: '2024-01-02',
    dateEnd: '2024-01-04',
    ...overrides,
  });

  it('retourne un tableau vide quand il n’y a aucune affectation (pas de données)', () => {
    const r = computeAverageLoadByCategory([], '2024-01-02', '2024-01-31');
    expect(r).toEqual([]);
  });

  it('moyenne = ETP quand l’affectation couvre uniquement des jours ouvrés à ETP 1 sur la période', () => {
    const assignments: Assignment[] = [base({})];
    const r = computeAverageLoadByCategory(assignments, '2024-01-02', '2024-01-04');
    expect(r).toHaveLength(1);
    expect(r[0].categoryId).toBe('civil');
    expect(r[0].averageLoad).toBeCloseTo(1, 5);
  });

  it('ignore les affectations sans intersection avec la période', () => {
    const assignments: Assignment[] = [
      base({
        id: 'past',
        dateStart: '2023-06-01',
        dateEnd: '2023-06-05',
      }),
    ];
    const r = computeAverageLoadByCategory(assignments, '2024-01-02', '2024-01-04');
    expect(r).toEqual([]);
  });

  it('rejette une période si la date de fin est avant le début', () => {
    expect(() =>
      computeAverageLoadByCategory([], '2024-02-01', '2024-01-01'),
    ).toThrow(/Période invalide/);
  });

  it('agrège séparément deux catégories sur la même fenêtre', () => {
    const assignments: Assignment[] = [
      base({ id: '1', categoryId: 'civil', etp: 0.5, dateStart: '2024-01-02', dateEnd: '2024-01-04' }),
      base({
        id: '2',
        categoryId: 'penal',
        etp: 1,
        dateStart: '2024-01-02',
        dateEnd: '2024-01-02',
      }),
    ];
    const r = computeAverageLoadByCategory(assignments, '2024-01-02', '2024-01-04');
    expect(r).toHaveLength(2);
    const civil = r.find((x) => x.categoryId === 'civil');
    const penal = r.find((x) => x.categoryId === 'penal');
    expect(civil?.averageLoad).toBeCloseTo(0.5, 5);
    expect(penal?.averageLoad).toBeCloseTo(1, 5);
  });
});
