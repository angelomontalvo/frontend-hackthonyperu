// features/clientes/pages/cliente-list/cliente-list.component.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cliente } from '../../../models/cliente.model';
import { ClienteService } from '../../../services/cliente.service';

@Component({
  selector: 'app-cliente-list',
  imports: [RouterLink],
  templateUrl: './cliente-list.component.html',
})
export class ClienteListComponent {
  private clienteService = inject(ClienteService);

  clientes = signal<Cliente[]>([]);
  cargando = signal(true);
  errorMensaje = signal<string | null>(null);

  constructor() {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.cargando.set(true);
    this.clienteService.listar().subscribe({
      next: (data) => {
        this.clientes.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.errorMensaje.set('No se pudieron cargar los clientes');
        this.cargando.set(false);
      },
    });
  }

  eliminar(cliente: Cliente): void {
    if (!confirm(`¿Eliminar al cliente "${cliente.nombreCompleto}"?`)) {
      return;
    }

    this.clienteService.eliminar(cliente.id).subscribe({
      next: () => this.cargarClientes(),
      error: (err) => {
        // Si el cliente ya tiene ventas asociadas, el backend bloquea el borrado (FK)
        this.errorMensaje.set(err.error?.mensaje ?? 'No se pudo eliminar el cliente');
      },
    });
  }
}
