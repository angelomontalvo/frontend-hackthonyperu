// features/clientes/pages/cliente-form/cliente-form.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../../services/cliente.service';

@Component({
  selector: 'app-cliente-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cliente-form.component.html',
})
export class ClienteFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private clienteService = inject(ClienteService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  clienteId = signal<number | null>(null);
  errorMensaje = signal<string | null>(null);
  cargando = signal(false);

  tiposDocumento = ['DNI', 'RUC', 'CE'];

  get esEdicion() {
    return this.clienteId() !== null;
  }

  form = this.fb.nonNullable.group({
    tipoDocumento: ['DNI', [Validators.required]],
    numeroDocumento: ['', [Validators.required, Validators.maxLength(20)]],
    nombreCompleto: ['', [Validators.required, Validators.maxLength(150)]],
    direccion: [''],
    telefono: [''],
    email: ['', [Validators.email]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.clienteId.set(id);
      this.cargarCliente(id);
    }
  }

  private cargarCliente(id: number): void {
    this.cargando.set(true);
    this.clienteService.buscarPorId(id).subscribe({
      next: (cliente) => {
        this.form.patchValue({
          tipoDocumento: cliente.tipoDocumento,
          numeroDocumento: cliente.numeroDocumento,
          nombreCompleto: cliente.nombreCompleto,
          direccion: cliente.direccion ?? '',
          telefono: cliente.telefono ?? '',
          email: cliente.email ?? '',
        });
        this.cargando.set(false);
      },
      error: () => {
        this.errorMensaje.set('No se pudo cargar el cliente');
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

    const request = this.form.getRawValue();
    const id = this.clienteId();

    const peticion = id
      ? this.clienteService.actualizar(id, request)
      : this.clienteService.crear(request);

    peticion.subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/clientes']);
      },
      error: (err) => {
        this.cargando.set(false);
        this.errorMensaje.set(err.error?.mensaje ?? 'Ocurrió un error al guardar el cliente');
      },
    });
  }
}
