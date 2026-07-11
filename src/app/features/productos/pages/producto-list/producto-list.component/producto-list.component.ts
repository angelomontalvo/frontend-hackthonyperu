// features/productos/pages/producto-list/producto-list.component.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto } from '../../../models/producto.model';
import { ProductoService } from '../../../services/producto.service';

@Component({
  selector: 'app-producto-list',
  imports: [RouterLink],
  templateUrl: './producto-list.component.html',
})
export class ProductoListComponent {
  private productoService = inject(ProductoService);

  productos = signal<Producto[]>([]);
  cargando = signal(true);
  errorMensaje = signal<string | null>(null);

  constructor() {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.cargando.set(true);
    this.productoService.listar().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.cargando.set(false);
        // console.log(data);
      },
      error: () => {
        this.errorMensaje.set('No se pudieron cargar los productos');
        this.cargando.set(false);
      },
    });
  }

  eliminar(producto: Producto): void {
    if (!confirm(`¿Eliminar el producto "${producto.nombre}"?`)) {
      return;
    }

    this.productoService.eliminar(producto.id).subscribe({
      next: () => this.cargarProductos(),
      error: () => this.errorMensaje.set('No se pudo eliminar el producto'),
    });
  }
}
