import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const router = inject(Router);
    const token = localStorage.getItem('access_token');

    let headersConfig: any = {
        // 'X-Requested-With' se añade para evitar que el navegador muestre
        // el popup nativo de autenticación básica si el servidor responde con 401.
        'X-Requested-With': 'XMLHttpRequest'
    };

    if (token && !req.url.includes('oauth/token')) {
        headersConfig['Authorization'] = `Bearer ${token}`;
    }

    const request = req.clone({ setHeaders: headersConfig });

    return next(request).pipe(
        catchError((error) => {
            if (error.status === 401) {
                if (!req.url.includes('oauth/token')) {
                    localStorage.removeItem('access_token');
                    router.navigate(['/login']);
                }
            }
            return throwError(() => error);
        })
    );
};