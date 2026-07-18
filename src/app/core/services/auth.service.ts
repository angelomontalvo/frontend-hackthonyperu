import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TokenStorageService } from './token-storage.service';
import { Observable, tap } from 'rxjs';
import { LoginRequest, LoginResponse } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private tokenStorage = inject(TokenStorageService);
  private baseUrl = '/api/auth';

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/login`, request)
      .pipe(tap((respuesta) => this.tokenStorage.guardarSesion(respuesta)));
  }

  logout(): void {
    this.tokenStorage.cerrarSesion();
  }
}
