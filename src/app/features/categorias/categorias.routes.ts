// features/categorias/categorias.routes.ts
import { Routes } from '@angular/router';

export const categoriasRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/categoria-list/categoria-list.component/categoria-list.component').then(
        (m) => m.CategoriaListComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/categoria-form/categoria-form.component/categoria-form.component').then(
        (m) => m.CategoriaFormComponent,
      ),
  },
  {
    path: 'editar/:id',
    loadComponent: () =>
      import('./pages/categoria-form/categoria-form.component/categoria-form.component').then(
        (m) => m.CategoriaFormComponent,
      ),
  },
];
