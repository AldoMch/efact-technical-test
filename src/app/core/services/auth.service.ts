import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient);
    // Usamos el proxy
    private apiUrl = '/api-efact-ose/oauth/token';

    constructor() { }
    /**
     * Realiza la autenticación contra el servidor OAuth de Efact.
     * Utiliza credenciales Basic Auth en cabecera y x-www-form-urlencoded en el cuerpo.
     * @param username RUC o identificador de usuario.
     * @param pass Contraseña encriptada (hash).
     * @returns Observable con el token de acceso.
     */
    login(username: string, pass: string): Observable<any> {
        const body = new URLSearchParams();
        body.set('grant_type', 'password');
        body.set('username', username);
        body.set('password', pass);

        const headers = new HttpHeaders({
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic Y2xpZW50OnNlY3JldA=='
        });

        return this.http.post(this.apiUrl, body.toString(), { headers });
    }

    saveToken(token: string): void {
        localStorage.setItem('access_token', token);
    }

    getToken(): string | null {
        return localStorage.getItem('access_token');
    }
}