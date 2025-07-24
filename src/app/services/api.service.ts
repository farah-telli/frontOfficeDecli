import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { GenericFilterRequest, SiteEntryPresence, SiteExitPresence, PaginatedResponse } from '../models/presence';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) { }

  /**
   * Dynamically filters site entry presence records.
   * This sends a POST request to the /filter endpoint as required by the backend.
   */
  filterEntryPresences(filter: GenericFilterRequest, page: number, size: number): Observable<PaginatedResponse<SiteEntryPresence>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', 'presence.dateTime,desc');

    return this.http.post<PaginatedResponse<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences/filter`, filter, { params })
      .pipe(catchError(this.handleError));
  }

  /**
   * Dynamically filters site exit presence records.
   */
  filterExitPresences(filter: GenericFilterRequest, page: number, size: number): Observable<PaginatedResponse<SiteExitPresence>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', 'presence.dateTime,desc');

    return this.http.post<PaginatedResponse<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences/filter`, filter, { params })
      .pipe(catchError(this.handleError));
  }
  
  private handleError(error: any) {
    console.error('An API error occurred', error);
    return throwError(() => new Error('An error occurred with the API request.'));
  }
}