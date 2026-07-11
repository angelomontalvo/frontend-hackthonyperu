// features/ventas/pages/venta-detail/venta-detail.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { VentaService } from '../../../services/venta.service';
import { VentaResponse } from '../../../models/venta.model';

@Component({
  selector: 'app-venta-detail',
  imports: [DatePipe, RouterLink],
  templateUrl: './venta-detail.component.html',
})
export class VentaDetailComponent implements OnInit {
  private ventaService = inject(VentaService);
  private route = inject(ActivatedRoute);

  venta = signal<VentaResponse | null>(null);
  errorMensaje = signal<string | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ventaService.buscarPorId(id).subscribe({
      next: (data) => this.venta.set(data),
      error: () => this.errorMensaje.set('No se pudo cargar la venta'),
    });
  }
}
