import { Injectable, signal } from '@angular/core';
import { LoginResponse } from '../models/auth.model';

const TOKEN_KEY = 'auth_token';
const USER_ID_KEY = 'auth_user_id';
const USERNAME_KEY = 'auth_username';
const ROL_KEY = 'auth_rol';

@Injectable({
  providedIn: 'root',
})
export class TokenStorageService {
  // Signal reactivo: cualquier componente puede saber si hay sesión activa
  isAuthenticated = signal<boolean>(this.hayTokenGuardado());

  guardarSesion(respuesta: LoginResponse): void {
    localStorage.setItem(TOKEN_KEY, respuesta.token);
    localStorage.setItem(USER_ID_KEY, String(respuesta.userId));
    localStorage.setItem(USERNAME_KEY, respuesta.username);
    localStorage.setItem(ROL_KEY, respuesta.rol);

    this.isAuthenticated.set(true);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getUserId(): number | null {
    const id = localStorage.getItem(USER_ID_KEY);
    return id ? Number(id) : null;
  }

  getUsername(): string | null {
    return localStorage.getItem(USERNAME_KEY);
  }

  getRol(): string | null {
    return localStorage.getItem(ROL_KEY);
  }

  cerrarSesion(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_ID_KEY);
    localStorage.removeItem(USERNAME_KEY);
    localStorage.removeItem(ROL_KEY);
    this.isAuthenticated.set(false);
  }

  private hayTokenGuardado(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }
}
