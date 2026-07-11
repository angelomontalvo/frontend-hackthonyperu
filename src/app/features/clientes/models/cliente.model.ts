export interface Cliente {
  id: number;
  tipoDocumento: string;
  numeroDocumento: string;
  nombreCompleto: string;
  direccion: string | null;
  telefono: string | null;
  email: string | null;
}

export interface ClienteRequest {
  tipoDocumento: string;
  numeroDocumento: string;
  nombreCompleto: string;
  direccion: string | null;
  telefono: string | null;
  email: string | null;
}
