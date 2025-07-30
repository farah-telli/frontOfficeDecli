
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

  // ===================== Site Entry Presence =====================

  /**
   * Creates a new site entry presence.
   */
  createEntryPresence(dto: SiteEntryPresence): Observable<ApiResponse<SiteEntryPresence>> {
    return this.http.post<ApiResponse<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences`, dto)
      .pipe(catchError(this.handleError));
  }

  /**
   * Gets a site entry presence by ID.
   */
  getEntryPresenceById(id: number): Observable<ApiResponse<SiteEntryPresence>> {
    return this.http.get<ApiResponse<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences/${id}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Gets all site entry presences (paged).
   */
  getAllEntryPresences(page: number, size: number): Observable<Page<SiteEntryPresence>> {
    const params = new HttpParams().set('page', page.toString()).set('size', size.toString());
    return this.http.get<Page<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences`, { params })
      .pipe(catchError(this.handleError));
  }

  /**
   * Updates a site entry presence by ID (PUT).
   */
  updateEntryPresence(id: number, dto: SiteEntryPresence): Observable<ApiResponse<SiteEntryPresence>> {
    return this.http.put<ApiResponse<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences/${id}`, dto)
      .pipe(catchError(this.handleError));
  }

  /**
   * Partially updates a site entry presence by ID (PATCH).
   */
  partialUpdateEntryPresence(id: number, updates: Partial<SiteEntryPresence>): Observable<ApiResponse<SiteEntryPresence>> {
    return this.http.patch<ApiResponse<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences/${id}`, updates)
      .pipe(catchError(this.handleError));
  }

  /**
   * Deletes a site entry presence by ID.
   */
  deleteEntryPresence(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/site-entry-presences/${id}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Gets entry presences by date (paged).
   */
  getEntryPresencesByDate(date: string, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    const params = new HttpParams().set('date', date).set('page', page.toString()).set('size', size.toString());
    return this.http.get<Page<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences/date`, { params })
      .pipe(catchError(this.handleError));
  }

  /**
   * Dynamically filters site entry presence records.
   * This sends a POST request to the /filter endpoint as required by the backend.
   */
  filterEntryPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.post<ApiResponse<Page<SiteEntryPresence>>>(`${this.baseUrl}/site-entry-presences/filter`, filter, { params })
      .pipe(
        map(response => response && response.data ? response.data : { content: [], last: true, totalPages: 0, totalElements: 0, size: 0, number: 0, sort: null, first: true, numberOfElements: 0, empty: true, pageable: null }),
        catchError(this.handleError)
      );
  }

  /**
   * Gets entry presences between two dates (paged).
   */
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

  // ===================== Site Exit Presence =====================

  /**
   * Creates a new site exit presence.
   */
  createExitPresence(dto: SiteExitPresence): Observable<ApiResponse<SiteExitPresence>> {
    return this.http.post<ApiResponse<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences`, dto)
      .pipe(catchError(this.handleError));
  }

  /**
   * Gets a site exit presence by ID.
   */
  getExitPresenceById(id: number): Observable<ApiResponse<SiteExitPresence>> {
    return this.http.get<ApiResponse<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences/${id}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Gets all site exit presences (paged).
   */
  getAllExitPresences(page: number, size: number): Observable<Page<SiteExitPresence>> {
    const params = new HttpParams().set('page', page.toString()).set('size', size.toString());
    return this.http.get<Page<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences`, { params })
      .pipe(catchError(this.handleError));
  }

  /**
   * Updates a site exit presence by ID (PUT).
   */
  updateExitPresence(id: number, dto: SiteExitPresence): Observable<ApiResponse<SiteExitPresence>> {
    return this.http.put<ApiResponse<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences/${id}`, dto)
      .pipe(catchError(this.handleError));
  }

  /**
   * Partially updates a site exit presence by ID (PATCH).
   */
  partialUpdateExitPresence(id: number, updates: Partial<SiteExitPresence>): Observable<ApiResponse<SiteExitPresence>> {
    return this.http.patch<ApiResponse<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences/${id}`, updates)
      .pipe(catchError(this.handleError));
  }

  /**
   * Deletes a site exit presence by ID.
   */
  deleteExitPresence(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/site-exit-presences/${id}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Gets exit presences by date (paged).
   */
  getExitPresencesByDate(date: string, page: number, size: number): Observable<Page<SiteExitPresence>> {
    const params = new HttpParams().set('date', date).set('page', page.toString()).set('size', size.toString());
    return this.http.get<Page<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences/date`, { params })
      .pipe(catchError(this.handleError));
  }

  /**
   * Dynamically filters site exit presence records.
   */
  filterExitPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteExitPresence>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.post<ApiResponse<Page<SiteExitPresence>>>(`${this.baseUrl}/site-exit-presences/filter`, filter, { params })
      .pipe(
        map(response => response && response.data ? response.data : { content: [], last: true, totalPages: 0, totalElements: 0, size: 0, number: 0, sort: null, first: true, numberOfElements: 0, empty: true, pageable: null }),
        catchError(this.handleError)
      );
  }

  /**
   * Gets exit presences between two dates (paged).
   */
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

  private handleError(error: any) {
    console.error('An API error occurred', error);
    return throwError(() => new Error('An error occurred with the API request.'));
  }
}
