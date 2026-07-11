import { Component, inject, OnInit, signal } from '@angular/core';
import { TokenStorageService } from '../../../core/services/token-storage.service';
import { NgApexchartsModule } from 'ng-apexcharts';
import { DashboardService } from '../dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  imports: [NgApexchartsModule]
})
export class DashboardComponent implements OnInit {
  private tokenStorage = inject(TokenStorageService);
  private dashboardService = inject(DashboardService);
  
  username = this.tokenStorage.getUsername();

  // Signals
  kpis = signal({
    ingresosTotales: 0,
    ordenesNuevas: 0,
    productosActivos: 0,
    clientesRegistrados: 0
  });

  ingresosChartOptions = signal<any>(null);
  productosChartOptions = signal<any>(null);
  ordenesChartOptions = signal<any>(null);
  clientesChartOptions = signal<any>(null);

  ngOnInit() {
    this.dashboardService.getStats().subscribe({
      next: (data) => {
        this.kpis.set({
          ingresosTotales: data.ingresosTotales || 0,
          ordenesNuevas: data.ordenesNuevas || 0,
          productosActivos: data.productosActivos || 0,
          clientesRegistrados: data.clientesRegistrados || 0
        });

        if (data.ingresosUltimos7Dias) {
          const ingresosFechas = data.ingresosUltimos7Dias.map((item: any) => item.fecha);
          const ingresosValores = data.ingresosUltimos7Dias.map((item: any) => item.valor);
          this.ingresosChartOptions.set({
            series: [{ name: "Ingresos", data: ingresosValores }],
            chart: { height: 350, type: "area", toolbar: { show: false }, background: 'transparent' },
            theme: { mode: 'dark' },
            dataLabels: { enabled: false },
            stroke: { curve: "smooth", colors: ['#e11d48'] },
            fill: {
              type: "gradient",
              gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.9, stops: [0, 90, 100] }
            },
            xaxis: { categories: ingresosFechas },
            colors: ['#e11d48']
          });
        }

        if (data.ventasDiariasUltimos7Dias) {
          const ventasFechas = data.ventasDiariasUltimos7Dias.map((item: any) => item.fecha);
          const ventasValores = data.ventasDiariasUltimos7Dias.map((item: any) => item.valor);
          this.ordenesChartOptions.set({
            series: [{ name: "Ventas", data: ventasValores }],
            chart: { type: "bar", height: 350, toolbar: { show: false }, background: 'transparent' },
            theme: { mode: 'dark' },
            plotOptions: { bar: { borderRadius: 4, columnWidth: '40%' } },
            dataLabels: { enabled: false },
            xaxis: { categories: ventasFechas },
            colors: ['#3b82f6']
          });
        }

        if (data.topProductos) {
          const prodNombres = data.topProductos.map((item: any) => item.nombre);
          const prodCantidades = data.topProductos.map((item: any) => item.cantidad);
          this.productosChartOptions.set({
            series: prodCantidades,
            chart: { type: "donut", height: 350, background: 'transparent' },
            theme: { mode: 'dark' },
            labels: prodNombres,
            colors: ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6'],
            plotOptions: { pie: { donut: { size: '65%' } } },
            legend: { position: 'bottom' },
            stroke: { show: false }
          });
        }

        if (data.topClientes) {
          const clienteNombres = data.topClientes.map((item: any) => item.nombre);
          const clienteTotales = data.topClientes.map((item: any) => item.totalComprado);
          this.clientesChartOptions.set({
            series: [{ name: "Compras", data: clienteTotales }],
            chart: { type: "bar", height: 350, toolbar: { show: false }, background: 'transparent' },
            theme: { mode: 'dark' },
            plotOptions: { bar: { horizontal: true, borderRadius: 4 } },
            dataLabels: { enabled: false },
            xaxis: { categories: clienteNombres },
            colors: ['#10b981']
          });
        }
      },
      error: (err) => {
        console.error("Error cargando el dashboard:", err);
      }
    });
  }
}
