// features/ventas/pages/venta-form/venta-form.component.ts
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { VentaService } from '../../../services/venta.service';
import { ProductoService } from '../../../../productos/services/producto.service';
import { ClienteService } from '../../../../clientes/services/cliente.service';
import { TokenStorageService } from '../../../../../core/services/token-storage.service';
import { Cliente } from '../../../../clientes/models/cliente.model';
import { Producto } from '../../../../productos/models/producto.model';
import { ItemCarrito } from '../../../models/venta.model';

@Component({
  selector: 'app-venta-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './venta-form.component.html',
})
export class VentaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private ventaService = inject(VentaService);
  private productoService = inject(ProductoService);
  private clienteService = inject(ClienteService);
  private tokenStorage = inject(TokenStorageService);
  private router = inject(Router);

  clientes = signal<Cliente[]>([]);
  productos = signal<Producto[]>([]);
  carrito = signal<ItemCarrito[]>([]);

  errorMensaje = signal<string | null>(null);
  cargando = signal(false);

  // Formulario principal: solo el cliente
  formVenta = this.fb.group({
    clienteId: [null as number | null, [Validators.required]],
  });

  // Formulario pequeño para agregar un producto al carrito
  formAgregar = this.fb.group({
    productoId: [null as number | null, [Validators.required]],
    cantidad: [1, [Validators.required, Validators.min(1)]],
  });

  // Total calculado automáticamente cada vez que cambia el carrito
  total = computed(() =>
    this.carrito().reduce((acc, item) => acc + item.cantidad * item.precioUnitario, 0),
  );

  ngOnInit(): void {
    this.clienteService.listar().subscribe({
      next: (data) => this.clientes.set(data),
      error: () => this.errorMensaje.set('No se pudieron cargar los clientes'),
    });

    this.productoService.listar().subscribe({
      next: (data) => this.productos.set(data.filter((p) => p.estado && p.stock > 0)),
      error: () => this.errorMensaje.set('No se pudieron cargar los productos'),
    });
  }

  agregarAlCarrito(): void {
    if (this.formAgregar.invalid) {
      this.formAgregar.markAllAsTouched();
      return;
    }

    const { productoId, cantidad } = this.formAgregar.getRawValue();
    const producto = this.productos().find((p) => p.id === Number(productoId));

    if (!producto || !cantidad) {
      return;
    }

    // Si el producto ya está en el carrito, suma la cantidad en vez de duplicar la fila
    const yaExiste = this.carrito().find((item) => item.productoId === producto.id);
    const cantidadActualEnCarrito = yaExiste?.cantidad ?? 0;
    const cantidadTotal = cantidadActualEnCarrito + cantidad;

    if (cantidadTotal > producto.stock) {
      this.errorMensaje.set(
        `Stock insuficiente para "${producto.nombre}". Disponible: ${producto.stock}, en carrito: ${cantidadTotal}`,
      );
      return;
    }

    this.errorMensaje.set(null);

    if (yaExiste) {
      this.carrito.update((lista) =>
        lista.map((item) =>
          item.productoId === producto.id ? { ...item, cantidad: cantidadTotal } : item,
        ),
      );
    } else {
      this.carrito.update((lista) => [
        ...lista,
        {
          productoId: producto.id,
          productoNombre: producto.nombre,
          precioUnitario: producto.precioVenta,
          stockDisponible: producto.stock,
          cantidad: cantidad,
        },
      ]);
    }

    // Reset solo del mini-formulario de agregar, no de todo
    this.formAgregar.reset({ productoId: null, cantidad: 1 });
  }

  quitarDelCarrito(productoId: number): void {
    this.carrito.update((lista) => lista.filter((item) => item.productoId !== productoId));
  }

  onSubmit(): void {
    if (this.formVenta.invalid) {
      this.formVenta.markAllAsTouched();
      return;
    }

    if (this.carrito().length === 0) {
      this.errorMensaje.set('Debe agregar al menos un producto a la venta');
      return;
    }

    const usuarioId = this.tokenStorage.getUserId();
    if (!usuarioId) {
      this.errorMensaje.set('No se pudo identificar al usuario. Vuelve a iniciar sesión.');
      return;
    }

    this.cargando.set(true);
    this.errorMensaje.set(null);

    const request = {
      clienteId: Number(this.formVenta.getRawValue().clienteId),
      usuarioId,
      detalles: this.carrito().map((item) => ({
        productoId: item.productoId,
        cantidad: item.cantidad,
      })),
    };

    this.ventaService.crear(request).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/ventas']);
      },
      error: (err) => {
        this.cargando.set(false);
        this.errorMensaje.set(err.error?.mensaje ?? 'Ocurrió un error al registrar la venta');
      },
    });
  }
}
