// features/roles/pages/rol-list/rol-list.component.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RolService } from '../../../services/rol.service';
import { Rol } from '../../../models/rol.model';

@Component({
  selector: 'app-rol-list',
  imports: [RouterLink],
  templateUrl: './rol-list.component.html',
})
export class RolListComponent {
  private rolService = inject(RolService);

  roles = signal<Rol[]>([]);
  cargando = signal(true);
  errorMensaje = signal<string | null>(null);

  constructor() {
    this.cargarRoles();
  }

  cargarRoles(): void {
    this.cargando.set(true);
    this.rolService.listar().subscribe({
      next: (data) => {
        this.roles.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.errorMensaje.set('No se pudieron cargar los roles');
        this.cargando.set(false);
      },
    });
  }

  eliminar(rol: Rol): void {
    if (!confirm(`¿Eliminar el rol "${rol.nombre}"?`)) {
      return;
    }

    this.rolService.eliminar(rol.id).subscribe({
      next: () => this.cargarRoles(),
      error: (err) => {
        // Si hay usuarios con este rol, el backend bloquea el borrado (FK fk_usuario_rol)
        this.errorMensaje.set(err.error?.mensaje ?? 'No se pudo eliminar el rol');
      },
    });
  }
}
