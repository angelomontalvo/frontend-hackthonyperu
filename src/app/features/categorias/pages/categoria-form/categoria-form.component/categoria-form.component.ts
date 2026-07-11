import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoriaService } from '../../../services/categoria.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-categoria-form.component',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './categoria-form.component.html',
  styleUrl: './categoria-form.component.css',
})
export class CategoriaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private categoriaService = inject(CategoriaService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  categoriaId = signal<number | null>(null);
  errorMensaje = signal<string | null>(null);
  cargando = signal(false);

  get esEdicion() {
    return this.categoriaId() !== null;
  }

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    descripcion: ['', [Validators.maxLength(255)]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.categoriaId.set(id);
      this.cargarCategoria(id);
    }
  }

  private cargarCategoria(id: number): void {
    this.cargando.set(true);

    this.categoriaService.buscarPorId(id).subscribe({
      next: (categoria) => {
        this.form.patchValue({
          nombre: categoria.nombre,
          descripcion: categoria.descripcion ?? '',
        });
        this.cargando.set(false);
      },
      error: () => {
        this.errorMensaje.set('No se pudo cargar la categoría');
        this.cargando.set(false);
      },
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.errorMensaje.set(null);

    const formValue = this.form.getRawValue();

    const request = {
      ...formValue,
      descripcion: formValue.descripcion.trim() || null,
    };
    const id = this.categoriaId();

    const peticion = id
      ? this.categoriaService.actualizar(id, request)
      : this.categoriaService.crear(request);
    peticion.subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/categorias']);
      },
      error: (err) => {
        this.cargando.set(false);
        this.errorMensaje.set(err.error?.mensaje ?? 'Ocurrió un error al guardar la categoría');
      },
    });
  }
}
