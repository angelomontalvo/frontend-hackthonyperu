export interface Usuario {
  id: number;
  username: string;
  nombreCompleto: string;
  estado: boolean;
  rolId: number;
  rolNombre: string;
  fechaCreacion: string;
}

export interface UsuarioRequest {
  username: string;
  password?: string; // opcional en edición
  nombreCompleto: string;
  rolId: number;
}
