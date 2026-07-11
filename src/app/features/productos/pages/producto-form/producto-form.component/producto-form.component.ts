// features/productos/pages/producto-form/producto-form.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductoService } from '../../../services/producto.service';
import { CategoriaService } from '../../../../categorias/services/categoria.service';
import { Categoria } from '../../../../categorias/models/categoria.model';

@Component({
  selector: 'app-producto-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './producto-form.component.html',
})
export class ProductoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  categorias = signal<Categoria[]>([]);
  errorMensaje = signal<string | null>(null);
  cargando = signal(false);

  productoId = signal<number | null>(null);
  get esEdicion() {
    return this.productoId() !== null;
  }

  form = this.fb.group({
    codigoSku: ['', [Validators.required, Validators.maxLength(50)]],
    nombre: ['', [Validators.required, Validators.maxLength(150)]],
    descripcion: [''],
    precioVenta: [0, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    categoriaId: [null as number | null, [Validators.required]],
  });

  ngOnInit(): void {
    this.cargarCategorias();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.productoId.set(id);
      this.cargarProducto(id);
    }
  }

  private cargarCategorias(): void {
    this.categoriaService.listar().subscribe({
      next: (data) => this.categorias.set(data),
      error: () => this.errorMensaje.set('No se pudieron cargar las categorías'),
    });
  }

  private cargarProducto(id: number): void {
    this.productoService.buscarPorId(id).subscribe({
      next: (producto) => {
        this.form.patchValue({
          codigoSku: producto.codigoSku,
          nombre: producto.nombre,
          descripcion: producto.descripcion,
          precioVenta: producto.precioVenta,
          stock: producto.stock,
          categoriaId: producto.categoriaId,
        });
      },
      error: () => this.errorMensaje.set('No se pudo cargar el producto'),
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.errorMensaje.set(null);

    const request = this.form.getRawValue() as any;
    const id = this.productoId();

    const peticion = id
      ? this.productoService.actualizar(id, request)
      : this.productoService.crear(request);

    peticion.subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/productos']);
      },
      error: (err) => {
        this.cargando.set(false);
        this.errorMensaje.set(err.error?.mensaje ?? 'Ocurrió un error al guardar el producto');
      },
    });
  }
}
