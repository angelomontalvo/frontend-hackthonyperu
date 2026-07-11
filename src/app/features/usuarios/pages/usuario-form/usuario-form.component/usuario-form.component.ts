// features/usuarios/pages/usuario-form/usuario-form.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../../services/usuario.service';
import { RolService } from '../../../../roles/services/rol.service';
import { Rol } from '../../../../roles/models/rol.model';

@Component({
  selector: 'app-usuario-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './usuario-form.component.html',
})
export class UsuarioFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioService);
  private rolService = inject(RolService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  roles = signal<Rol[]>([]);
  usuarioId = signal<number | null>(null);
  errorMensaje = signal<string | null>(null);
  cargando = signal(false);

  get esEdicion() {
    return this.usuarioId() !== null;
  }

  form = this.fb.group({
    username: ['', [Validators.required, Validators.maxLength(50)]],
    password: ['', [Validators.minLength(6)]], // required se agrega dinámicamente solo en creación
    nombreCompleto: ['', [Validators.required, Validators.maxLength(150)]],
    rolId: [null as number | null, [Validators.required]],
  });

  ngOnInit(): void {
    this.cargarRoles();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.usuarioId.set(id);
      this.cargarUsuario(id);
    } else {
      // Solo en creación, el password es obligatorio
      this.form.get('password')?.addValidators(Validators.required);
      this.form.get('password')?.updateValueAndValidity();
    }
  }

  private cargarRoles(): void {
    this.rolService.listar().subscribe({
      next: (data) => this.roles.set(data),
      error: () => this.errorMensaje.set('No se pudieron cargar los roles'),
    });
  }

  private cargarUsuario(id: number): void {
    this.usuarioService.buscarPorId(id).subscribe({
      next: (usuario) => {
        this.form.patchValue({
          username: usuario.username,
          nombreCompleto: usuario.nombreCompleto,
          rolId: usuario.rolId,
        });
      },
      error: () => this.errorMensaje.set('No se pudo cargar el usuario'),
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.errorMensaje.set(null);

    const valores = this.form.getRawValue();

    // Si está editando y dejó el password vacío, no lo enviamos
    const request = {
      ...valores,
      password: valores.password?.trim() ? valores.password : undefined,
    };

    const id = this.usuarioId();

    const peticion = id
      ? this.usuarioService.actualizar(id, request as any)
      : this.usuarioService.crear(request as any);

    peticion.subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/usuarios']);
      },
      error: (err) => {
        this.cargando.set(false);
        this.errorMensaje.set(err.error?.mensaje ?? 'Ocurrió un error al guardar el usuario');
      },
    });
  }
}
