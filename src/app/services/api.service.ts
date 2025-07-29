
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { GenericFilterRequest, SiteEntryPresence, SiteExitPresence, Page, ApiResponse } from '../models/presence';
import { map } from 'rxjs/operators';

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
  filterEntryPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', 'presence.reservationDate,desc');

    return this.http.post<ApiResponse<Page<SiteEntryPresence>>>(`${this.baseUrl}/site-entry-presences/filter`, filter, { params })
      .pipe(
        map(response => response && response.data ? response.data : { content: [], last: true, totalPages: 0, totalElements: 0, size: 0, number: 0, sort: null, first: true, numberOfElements: 0, empty: true, pageable: null }),
        catchError(this.handleError)
      );
  }

  /**
   * Dynamically filters site exit presence records.
   */
  filterExitPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteExitPresence>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', 'presence.reservationDate,desc');

    return this.http.post<ApiResponse<Page<SiteExitPresence>>>(`${this.baseUrl}/site-exit-presences/filter`, filter, { params })
      .pipe(
        map(response => response && response.data ? response.data : { content: [], last: true, totalPages: 0, totalElements: 0, size: 0, number: 0, sort: null, first: true, numberOfElements: 0, empty: true, pageable: null }),
        catchError(this.handleError)
      );
  }

  getEntryPresencesBetweenDates(startDate: string, endDate: string, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    const params = new HttpParams()
      .set('startDate', startDate)
      .set('endDate', endDate)
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<ApiResponse<Page<SiteEntryPresence>>>(`${this.baseUrl}/site-entry-presences/between-dates`, { params })
      .pipe(
        map(response => response && response.data ? response.data : { content: [], last: true, totalPages: 0, totalElements: 0, size: 0, number: 0, sort: null, first: true, numberOfElements: 0, empty: true, pageable: null }),
        catchError(this.handleError)
      );
  }

  getExitPresencesBetweenDates(startDate: string, endDate: string, page: number, size: number): Observable<Page<SiteExitPresence>> {
    const params = new HttpParams()
      .set('startDate', startDate)
      .set('endDate', endDate)
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<ApiResponse<Page<SiteExitPresence>>>(`${this.baseUrl}/site-exit-presences/between-dates`, { params })
      .pipe(
        map(response => response && response.data ? response.data : { content: [], last: true, totalPages: 0, totalElements: 0, size: 0, number: 0, sort: null, first: true, numberOfElements: 0, empty: true, pageable: null }),
        catchError(this.handleError)
      );
  }

    /**
   * Updates the presence status (PRESENT/ABSENT) for a pupil by ID.
   */
  updatePresenceStatus(presenceId: number, status: 'PRESENT' | 'ABSENT'): Observable<ApiResponse<any>> {
    return this.http.patch<ApiResponse<any>>(
      `${this.baseUrl}/site-entry-presences/${presenceId}/status`,
      { status },
    ).pipe(
      catchError(this.handleError)
    );
  }
  
  private handleError(error: any) {
    console.error('An API error occurred', error);
    return throwError(() => new Error('An error occurred with the API request.'));
  }
}
