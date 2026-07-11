// shared/components/sidebar/sidebar.component.ts
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TokenStorageService } from '../../../../core/services/token-storage.service';

interface ModuloNav {
  label: string;
  ruta: string;
  icono: string; // path SVG simple, ver template
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  private tokenStorage = inject(TokenStorageService);
  private router = inject(Router);

  username = this.tokenStorage.getUsername();
  rol = this.tokenStorage.getRol();

  modulos: ModuloNav[] = [
    { label: 'Dashboard', ruta: '/dashboard', icono: 'grid' },
    { label: 'Productos', ruta: '/productos', icono: 'box' },
    { label: 'Categorías', ruta: '/categorias', icono: 'tag' },
    { label: 'Clientes', ruta: '/clientes', icono: 'users' },
    { label: 'Ventas', ruta: '/ventas', icono: 'cart' },
    { label: 'Usuarios', ruta: '/usuarios', icono: 'user' },
    { label: 'Roles', ruta: '/roles', icono: 'shield' },
  ];

  logout(): void {
    this.tokenStorage.cerrarSesion();
    this.router.navigate(['/auth/login']);
  }
}
