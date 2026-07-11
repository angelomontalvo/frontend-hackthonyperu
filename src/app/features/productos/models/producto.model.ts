//Analizar por que no se uso ProductoResponse
export interface Producto {
  id: number;
  codigoSku: string;
  nombre: string;
  descripcion: string | null;
  precioVenta: number;
  stock: number;
  estado: boolean;
  categoriaId: number;
  categoriaNombre: string;
  fechaCreacion: string;
}

export interface ProductoRequest {
  codigoSku: string;
  nombre: string;
  descripcion: string | null;
  precioVenta: number;
  stock: number;
  categoriaId: number;
}
