import { ActivatedRouteSnapshot } from '@angular/router';
import { describe, expect, it } from 'vitest';

import { resolveGuideContextFromSnapshot } from './guide-context.util';

function snapshotWithGuideContext(guideContext: unknown): ActivatedRouteSnapshot {
  return {
    firstChild: null,
    data: { guideContext },
  } as unknown as ActivatedRouteSnapshot;
}

describe('resolveGuideContextFromSnapshot', () => {
  it('returns input from deepest child route data', () => {
    const leaf = snapshotWithGuideContext('input');
    const root = {
      firstChild: leaf,
      data: {},
    } as unknown as ActivatedRouteSnapshot;
    expect(resolveGuideContextFromSnapshot(root)).toBe('input');
  });

  it('returns result from deepest child route data', () => {
    const leaf = snapshotWithGuideContext('result');
    const root = {
      firstChild: leaf,
      data: {},
    } as unknown as ActivatedRouteSnapshot;
    expect(resolveGuideContextFromSnapshot(root)).toBe('result');
  });

  it('returns null when guideContext is missing or invalid', () => {
    expect(resolveGuideContextFromSnapshot(snapshotWithGuideContext(undefined))).toBeNull();
    expect(resolveGuideContextFromSnapshot(snapshotWithGuideContext('other'))).toBeNull();
  });
});
