import { Routes } from '@angular/router';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./dashboard.component').then((m) => m.DashboardComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'input' },
      {
        path: 'input',
        data: { guideContext: 'input' },
        loadComponent: () =>
          import('./pages/input-page/input-page.component').then((m) => m.InputPageComponent),
      },
      {
        path: 'result',
        data: { guideContext: 'result' },
        loadComponent: () =>
          import('./pages/result-page/result-page.component').then((m) => m.ResultPageComponent),
      },
      { path: '**', redirectTo: 'input' },
    ],
  },
];

