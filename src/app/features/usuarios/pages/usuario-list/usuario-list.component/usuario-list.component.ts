// features/usuarios/pages/usuario-list/usuario-list.component.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UsuarioService } from '../../../services/usuario.service';
import { Usuario } from '../../../models/usuario.model';

@Component({
  selector: 'app-usuario-list',
  imports: [RouterLink],
  templateUrl: './usuario-list.component.html',
})
export class UsuarioListComponent {
  private usuarioService = inject(UsuarioService);

  usuarios = signal<Usuario[]>([]);
  cargando = signal(true);
  errorMensaje = signal<string | null>(null);

  constructor() {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.cargando.set(true);
    this.usuarioService.listar().subscribe({
      next: (data) => {
        this.usuarios.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.errorMensaje.set('No se pudieron cargar los usuarios');
        this.cargando.set(false);
      },
    });
  }

  eliminar(usuario: Usuario): void {
    if (!confirm(`¿Desactivar al usuario "${usuario.username}"?`)) {
      return;
    }

    this.usuarioService.eliminar(usuario.id).subscribe({
      next: () => this.cargarUsuarios(),
      error: (err) => {
        this.errorMensaje.set(err.error?.mensaje ?? 'No se pudo desactivar el usuario');
      },
    });
  }
}
