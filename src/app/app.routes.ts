import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard-guard';
import { LayoutComponent } from './shared/components/layout/layout.component/layout.component';
import { roleGuard } from './core/guards/role.guard-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.authRoutes),
  },

  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component/dashboard.component').then(
            (m) => m.DashboardComponent,
          ),
      },
      {
        path: 'productos',
        loadChildren: () =>
          import('./features/productos/productos.routes').then((m) => m.productosRoutes),
      },
      {
        path: 'categorias',
        loadChildren: () =>
          import('./features/categorias/categorias.routes').then((m) => m.categoriasRoutes),
      },
      {
        path: 'clientes',
        loadChildren: () =>
          import('./features/clientes/clientes.routes').then((m) => m.clientesRoutes),
      },
      {
        path: 'usuarios',
        //canActivate: [roleGuard(['ADMIN'])],
        loadChildren: () =>
          import('./features/usuarios/usuarios.routes').then((m) => m.usuariosRoutes),
      },
      {
        path: 'roles',
        //canActivate: [roleGuard(['ADMIN'])],
        loadChildren: () => import('./features/roles/roles.routes').then((m) => m.rolesRoutes),
      },
      {
        path: 'ventas',
        loadChildren: () => import('./features/ventas/ventas.routes').then((m) => m.ventasRoutes),
      },
      // ventas, usuarios, roles van aquí con el mismo patrón
    ],
  },
];
