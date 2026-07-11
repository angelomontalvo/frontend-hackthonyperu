// features/productos/productos.routes.ts
import { Routes } from '@angular/router';

export const productosRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/producto-list/producto-list.component/producto-list.component').then(
        (m) => m.ProductoListComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/producto-form/producto-form.component/producto-form.component').then(
        (m) => m.ProductoFormComponent,
      ),
  },
  {
    path: 'editar/:id',
    loadComponent: () =>
      import('./pages/producto-form/producto-form.component/producto-form.component').then(
        (m) => m.ProductoFormComponent,
      ),
  },
];
