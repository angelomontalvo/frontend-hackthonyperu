// features/roles/services/rol.service.ts
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { Rol, RolRequest } from '../models/rol.model';

@Injectable({ providedIn: 'root' })
export class RolService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/api/roles`;

  listar(): Observable<Rol[]> {
    return this.http.get<Rol[]>(this.baseUrl);
  }

  buscarPorId(id: number): Observable<Rol> {
    return this.http.get<Rol>(`${this.baseUrl}/${id}`);
  }

  crear(request: RolRequest): Observable<Rol> {
    return this.http.post<Rol>(this.baseUrl, request);
  }

  actualizar(id: number, request: RolRequest): Observable<Rol> {
    return this.http.put<Rol>(`${this.baseUrl}/${id}`, request);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
