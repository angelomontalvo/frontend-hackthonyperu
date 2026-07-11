import { Component, inject, signal } from '@angular/core';
import { CategoriaService } from '../../../services/categoria.service';
import { Categoria } from '../../../models/categoria.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-categoria-list.component',
  imports: [RouterLink],
  templateUrl: './categoria-list.component.html',
  styleUrl: './categoria-list.component.css',
})
export class CategoriaListComponent {
  private categoriaService = inject(CategoriaService);

  categorias = signal<Categoria[]>([]);
  cargando = signal<boolean>(true);
  errorMensaje = signal<string | null>(null);

  constructor() {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.cargando.set(true);
    this.categoriaService.listar().subscribe({
      next: (data) => {
        this.categorias.set(data);
        this.cargando.set(false);
        // console.log(data);
      },
      error: () => {
        this.errorMensaje.set('No se pudieron cargar las categorias');
        this.cargando.set(false);
      },
    });
  }

  eliminar(categoria: Categoria): void {
    if (!confirm('¿Estás seguro de eliminar la categoria ' + categoria.nombre)) {
      return;
    }

    this.categoriaService.eliminar(categoria.id).subscribe({
      next: () => this.cargarCategorias(),
      error: () => this.errorMensaje.set('No se pudo eliminar la categoria.'),
    });
  }
}
