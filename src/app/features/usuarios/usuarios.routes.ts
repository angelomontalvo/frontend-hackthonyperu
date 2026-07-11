import { Routes } from '@angular/router';

export const usuariosRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/usuario-list/usuario-list.component/usuario-list.component').then(
        (m) => m.UsuarioListComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/usuario-form/usuario-form.component/usuario-form.component').then(
        (m) => m.UsuarioFormComponent,
      ),
  },
  {
    path: 'editar/:id',
    loadComponent: () =>
      import('./pages/usuario-form/usuario-form.component/usuario-form.component').then(
        (m) => m.UsuarioFormComponent,
      ),
  },
];
