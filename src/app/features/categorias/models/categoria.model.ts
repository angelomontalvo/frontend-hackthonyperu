//Analizar por que no se uso CategoriaResponse
export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string | null;
  estado: boolean;
}

export interface CategoriaRequest {
  nombre: string;
  descripcion: string | null;
}
