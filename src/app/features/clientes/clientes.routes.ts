// features/clientes/clientes.routes.ts
import { Routes } from '@angular/router';

export const clientesRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/cliente-list/cliente-list.component/cliente-list.component').then(
        (m) => m.ClienteListComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/cliente-form/cliente-form.component/cliente-form.component').then(
        (m) => m.ClienteFormComponent,
      ),
  },
  {
    path: 'editar/:id',
    loadComponent: () =>
      import('./pages/cliente-form/cliente-form.component/cliente-form.component').then(
        (m) => m.ClienteFormComponent,
      ),
  },
];
