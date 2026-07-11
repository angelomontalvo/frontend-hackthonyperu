import { Routes } from '@angular/router';

export const rolesRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/rol-list/rol-list.component/rol-list.component').then(
        (m) => m.RolListComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/rol-form/rol-form.component/rol-form.component').then(
        (m) => m.RolFormComponent,
      ),
  },
  {
    path: 'editar/:id',
    loadComponent: () =>
      import('./pages/rol-form/rol-form.component/rol-form.component').then(
        (m) => m.RolFormComponent,
      ),
  },
];
