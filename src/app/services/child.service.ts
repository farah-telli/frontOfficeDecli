import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { Child } from '../models/child';
import { environment } from '../../environments/environment';
import { ApiServiceLogMessages } from './api.service.log_messages';
import { ApiResponse } from '../models/presence';

@Injectable({
  providedIn: 'root'
})
export class ChildService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private readonly http: HttpClient) { }

  getChildById(id: number): Observable<ApiResponse<Child>> {
    this.log(ApiServiceLogMessages.GET_CHILD_BY_ID, { id });
    return this.http.get<ApiResponse<Child>>(`${this.baseUrl}/presences/child/${id}`)
      .pipe(
        tap(response => this.logResponse('API Response', response)),
        catchError(error => {
          this.logResponse('API Error', error);
          return this.handleError(error);
        })
      );
  }

    private handleError(error: any) {
      let errorMsg = 'An error occurred with the API request.';
      if (error.error instanceof ErrorEvent) {
        errorMsg = `Client-side error: ${error.error.message}`;
      } else if (error.status) {
        errorMsg = `Server returned code ${error.status}: ${error.statusText || ''}`;
        if (error.error && typeof error.error === 'string') {
          errorMsg += ` - ${error.error}`;
        } else if (error.error?.message) {
          errorMsg += ` - ${error.error.message}`;
        }
      }
      console.error('API Error:', error);
      return throwError(() => new Error(errorMsg));
    }
  
    private log(message: string, data: any) {
      console.log(`[ApiService] ${message}`, JSON.stringify(data, null, 2));
    }
  
    private logResponse(message: string, response: any) {
      console.log(`[ApiService] ${message}:`, JSON.stringify(response, null, 2));
    }
}


