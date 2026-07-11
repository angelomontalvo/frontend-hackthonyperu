// features/ventas/pages/venta-list/venta-list.component.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VentaService } from '../../../services/venta.service';
import { VentaResponse } from '../../../models/venta.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-venta-list',
  imports: [RouterLink, DatePipe],
  templateUrl: './venta-list.component.html',
})
export class VentaListComponent {
  private ventaService = inject(VentaService);

  ventas = signal<VentaResponse[]>([]);
  cargando = signal(true);
  errorMensaje = signal<string | null>(null);

  constructor() {
    this.cargarVentas();
  }

  cargarVentas(): void {
    this.cargando.set(true);
    this.ventaService.listar().subscribe({
      next: (data) => {
        this.ventas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.errorMensaje.set('No se pudieron cargar las ventas');
        this.cargando.set(false);
      },
    });
  }
}
