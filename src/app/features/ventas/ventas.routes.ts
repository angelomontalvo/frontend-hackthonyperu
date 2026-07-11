// features/ventas/ventas.routes.ts
import { Routes } from '@angular/router';

export const ventasRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/venta-list/venta-list.component/venta-list.component').then(
        (m) => m.VentaListComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/venta-form/venta-form.component/venta-form.component').then(
        (m) => m.VentaFormComponent,
      ),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/venta-detail/venta-detail.component/venta-detail.component').then(
        (m) => m.VentaDetailComponent,
      ),
  },
];
