import type { ActivatedRouteSnapshot } from '@angular/router';

import type { GuideContext } from './models/guide.models';

export function resolveGuideContextFromSnapshot(
  root: ActivatedRouteSnapshot,
): GuideContext | null {
  let route: ActivatedRouteSnapshot | null = root;
  let deepest = root;

  while (route?.firstChild) {
    route = route.firstChild;
    deepest = route;
  }

  const ctx = deepest.data['guideContext'];
  return ctx === 'input' || ctx === 'result' ? ctx : null;
}
