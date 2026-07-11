// features/roles/pages/rol-form/rol-form.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RolService } from '../../../services/rol.service';

@Component({
  selector: 'app-rol-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './rol-form.component.html',
})
export class RolFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private rolService = inject(RolService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  rolId = signal<number | null>(null);
  errorMensaje = signal<string | null>(null);
  cargando = signal(false);

  get esEdicion() {
    return this.rolId() !== null;
  }

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(50)]],
    descripcion: ['', [Validators.maxLength(255)]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.rolId.set(id);
      this.cargarRol(id);
    }
  }

  private cargarRol(id: number): void {
    this.rolService.buscarPorId(id).subscribe({
      next: (rol) => {
        this.form.patchValue({
          nombre: rol.nombre,
          descripcion: rol.descripcion ?? '', //VALIDAR LOS ERRORS DE NULL EN EL BACKEND
        });
      },
      error: () => this.errorMensaje.set('No se pudo cargar el rol'),
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.errorMensaje.set(null);

    const request = this.form.getRawValue();
    const id = this.rolId();

    const peticion = id ? this.rolService.actualizar(id, request) : this.rolService.crear(request);

    peticion.subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/roles']);
      },
      error: (err) => {
        this.cargando.set(false);
        this.errorMensaje.set(err.error?.mensaje ?? 'Ocurrió un error al guardar el rol');
      },
    });
  }
}
