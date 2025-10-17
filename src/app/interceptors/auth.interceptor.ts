// src/app/interceptors/auth.interceptor.ts
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const AuthInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  // 🔹 Ne pas ajouter de token pour les routes d'authentification
  if (req.url.includes('/api/auth')) {
    return next(req);
  }

  // 🔹 Ajout du header Authorization si le token existe
  const authReq = token
    ? req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
      })
    : req;

  // 🔹 Gestion des erreurs
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        console.warn('⚠️ Token expiré ou non valide → redirection vers /sign-in');
        localStorage.removeItem('token');
        router.navigate(['/sign-in']);
      } else if (error.status === 403) {
        console.error('🚫 Accès refusé (forbidden)');
      } else if (error.status === 0) {
        console.error('🌐 Erreur réseau — backend injoignable');
      }
      return throwError(() => error);
    })
  );
};
