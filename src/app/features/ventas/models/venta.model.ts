export interface DetalleVentaRequest {
  productoId: number;
  cantidad: number;
}

export interface VentaRequest {
  clienteId: number;
  usuarioId: number;
  detalles: DetalleVentaRequest[];
}

export interface DetalleVentaResponse {
  id: number;
  productoId: number;
  productoNombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface VentaResponse {
  id: number;
  serieCorrelativo: string;
  fechaVenta: string;
  total: number;
  clienteId: number;
  clienteNombre: string;
  usuarioId: number;
  usuarioNombre: string;
  detalles: DetalleVentaResponse[];
}

// Tipo auxiliar SOLO de frontend, para manejar el carrito antes de enviarlo
export interface ItemCarrito {
  productoId: number;
  productoNombre: string;
  precioUnitario: number;
  stockDisponible: number;
  cantidad: number;
}
