import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { SiteEntryPresence, SiteExitPresence } from '../models/presence';
import { ApiResponse, Page } from '../models/api-response';
import { ApiServiceLogMessages } from './api.service.log_messages';
import { LoggerService } from './logger.service';
import { Child } from '../models/child';
import { Location } from '../models/location';
import { PageableRequest } from '../models/PageableRequest';
import { GenericFilterRequest } from '../models/generic-filter-request';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = `${environment.apiUrl}`;

  constructor(
    private readonly http: HttpClient,
    private readonly logger: LoggerService
  ) { }

  // =====================  Presence =====================

  /**
   * Marks a presence as present, absent or pending. This method is a wrapper around updateEntryPresence
   * and updateExitPresence methods.
   * @param id The presence ID to update
   * @param status The status to apply to the presence. One of 'present', 'absent' or 'Pending'.
   * @returns An Observable that emits a response with a void payload, or an error if something goes wrong.
   */
  updatePresenceStatus(id: number, status: 'present' | 'absent' | 'Pending'): Observable<ApiResponse<void>> {
    this.logger.log(ApiServiceLogMessages.MARK_PRESENCE_STATUS, { id, status });
    const params = new HttpParams().set('status', status);
    return this.http.patch<ApiResponse<void>>(`${this.baseUrl}/presences/status/${id}`, {}, { params })
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }



  // ===================== Site Entry Presence =====================

  /**
   * Gets a site entry presence by ID.
   */
  getEntryPresenceById(id: number): Observable<ApiResponse<SiteEntryPresence>> {
    this.logger.log(ApiServiceLogMessages.GET_ENTRY_PRESENCE_BY_ID, { id });
    return this.http.get<ApiResponse<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences/${id}`)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Gets all site entry presences (paged).
   */
  getAllEntryPresences(pageableRequest: PageableRequest): Observable<ApiResponse<Page<SiteEntryPresence>>> {
    this.logger.log(ApiServiceLogMessages.GET_ALL_ENTRY_PRESENCES, pageableRequest);
    const queryString = pageableRequest.toQueryString();
    return this.http.get<ApiResponse<Page<SiteEntryPresence>>>(`${this.baseUrl}/site-entry-presences${queryString}`)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Updates a site entry presence by ID (PUT).
   */
  updateEntryPresence(id: number, dto: SiteEntryPresence): Observable<ApiResponse<SiteEntryPresence>> {
    this.logger.log(ApiServiceLogMessages.UPDATE_ENTRY_PRESENCE, { id, dto });
    return this.http.put<ApiResponse<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences/${id}`, dto)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Partially updates a site entry presence by ID (PATCH).
   */
  partialUpdateEntryPresence(id: number, updates: Partial<SiteEntryPresence>): Observable<ApiResponse<SiteEntryPresence>> {
    this.logger.log(ApiServiceLogMessages.PARTIAL_UPDATE_ENTRY_PRESENCE, { id, updates });
    return this.http.patch<ApiResponse<SiteEntryPresence>>(`${this.baseUrl}/site-entry-presences/${id}`, updates)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Deletes a site entry presence by ID.
   */
  deleteEntryPresence(id: number): Observable<ApiResponse<void>> {
    this.logger.log(ApiServiceLogMessages.DELETE_ENTRY_PRESENCE, { id });
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/site-entry-presences/${id}`)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Gets entry presences by date (paged).
   */
  getEntryPresencesByDate(date: string, pageableRequest: PageableRequest): Observable<ApiResponse<Page<SiteEntryPresence>>> {
    this.logger.log(ApiServiceLogMessages.GET_ENTRY_PRESENCES_BY_DATE, { date, pageableRequest });
    const queryString = pageableRequest.toQueryString();
    return this.http.get<ApiResponse<Page<SiteEntryPresence>>>(`${this.baseUrl}/site-entry-presences/date${queryString}&date=${encodeURIComponent(date)}`)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Dynamically filters site entry presence records.
   * This sends a POST request to the /filter endpoint as required by the backend.
   */
  filterEntryPresences(filter: GenericFilterRequest, pageableRequest: PageableRequest): Observable<ApiResponse<Page<SiteEntryPresence>>> {
    this.logger.log(ApiServiceLogMessages.FILTER_ENTRY_PRESENCES, { filter, pageableRequest });
    const queryString = pageableRequest.toQueryString();
    return this.http.post<ApiResponse<Page<SiteEntryPresence>>>(`${this.baseUrl}/site-entry-presences/filter${queryString}`, filter)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Gets entry presences between two dates (paged).
   */
  // getEntryPresencesBetweenDates(startDateTime: string, endDateTime: string, pageableRequest: PageableRequest): Observable<ApiResponse<Page<SiteEntryPresence>>> {
  //   this.log(ApiServiceLogMessages.GET_ENTRY_PRESENCES_BETWEEN_DATES, { startDateTime, endDateTime, pageableRequest });
  //   const queryString = pageableRequest.toQueryString();
  //   return this.http.get<ApiResponse<Page<SiteEntryPresence>>>(`${this.baseUrl}/site-entry-presences/between-dates${queryString}&startDateTime=${encodeURIComponent(startDateTime)}&endDateTime=${encodeURIComponent(endDateTime)}`)
  //     .pipe(
  //       tap(response => this.logResponse('API Response', response)),
  //       catchError(this.logger.handleE)
  //     );
  // }


  // ===================== Site Exit Presence =====================

  /**
   * Creates a new site exit presence.
   */
  createExitPresence(dto: SiteExitPresence): Observable<ApiResponse<SiteExitPresence>> {
    this.logger.log(ApiServiceLogMessages.CREATE_EXIT_PRESENCE, dto);
    return this.http.post<ApiResponse<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences`, dto)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Gets a site exit presence by ID.
   */
  getExitPresenceById(id: number): Observable<ApiResponse<SiteExitPresence>> {
    this.logger.log(ApiServiceLogMessages.GET_EXIT_PRESENCE_BY_ID, { id });
    return this.http.get<ApiResponse<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences/${id}`)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Gets all site exit presences (paged).
   */
  getAllExitPresences(pageableRequest: PageableRequest): Observable<ApiResponse<Page<SiteExitPresence>>> {
    this.logger.log(ApiServiceLogMessages.GET_ALL_EXIT_PRESENCES, pageableRequest);
    const queryString = pageableRequest.toQueryString();
    return this.http.get<ApiResponse<Page<SiteExitPresence>>>(`${this.baseUrl}/site-exit-presences${queryString}`)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Updates a site exit presence by ID (PUT).
   */
  updateExitPresence(id: number, dto: SiteExitPresence): Observable<ApiResponse<SiteExitPresence>> {
    this.logger.log(ApiServiceLogMessages.UPDATE_EXIT_PRESENCE, { id, dto });
    return this.http.put<ApiResponse<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences/${id}`, dto)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Partially updates a site exit presence by ID (PATCH).
   */
  partialUpdateExitPresence(id: number, updates: Partial<SiteExitPresence>): Observable<ApiResponse<SiteExitPresence>> {
    this.logger.log(ApiServiceLogMessages.PARTIAL_UPDATE_EXIT_PRESENCE, { id, updates });
    return this.http.patch<ApiResponse<SiteExitPresence>>(`${this.baseUrl}/site-exit-presences/${id}`, updates)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Deletes a site exit presence by ID.
   */
  deleteExitPresence(id: number): Observable<ApiResponse<void>> {
    this.logger.log(ApiServiceLogMessages.DELETE_EXIT_PRESENCE, { id });
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/site-exit-presences/${id}`)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(this.logger.handleError)
      );
  }

  /**
   * Gets exit presences by date (paged).
   */
  getExitPresencesByDate(date: string, pageableRequest: PageableRequest): Observable<ApiResponse<Page<SiteExitPresence>>> {
    this.logger.log(ApiServiceLogMessages.GET_EXIT_PRESENCES_BY_DATE, { date, pageableRequest });
    const queryString = pageableRequest.toQueryString();
    return this.http.get<ApiResponse<Page<SiteExitPresence>>>(`${this.baseUrl}/site-exit-presences/date${queryString}&date=${encodeURIComponent(date)}`)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(error => {
          this.logger.logError('API Error', error);
          return this.logger.handleError(error);
        })
      );
  }

  /**
   * Dynamically filters site exit presence records.
   */
  filterExitPresences(filter: GenericFilterRequest, pageableRequest: PageableRequest): Observable<ApiResponse<Page<SiteExitPresence>>> {
    this.logger.log(ApiServiceLogMessages.FILTER_EXIT_PRESENCES, { filter, pageableRequest });
    const queryString = pageableRequest.toQueryString();
    return this.http.post<ApiResponse<Page<SiteExitPresence>>>(`${this.baseUrl}/site-exit-presences/filter${queryString}`, filter)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(error => {
          this.logger.logError('API Error', error);
          return this.logger.handleError(error);
        })
      );
  }

  /**
   * Gets exit presences between two dates (paged).
   */
  // getExitPresencesBetweenDates(startDateTime: string, endDateTime: string, pageableRequest: PageableRequest): Observable<ApiResponse<Page<SiteExitPresence>>> {
  //   this.log(ApiServiceLogMessages.GET_EXIT_PRESENCES_BETWEEN_DATES, { startDateTime, endDateTime, pageableRequest });
  //   const queryString = pageableRequest.toQueryString();
  //   return this.http.get<ApiResponse<Page<SiteExitPresence>>>(`${this.baseUrl}/site-exit-presences/between-dates${queryString}&startDateTime=${encodeURIComponent(startDateTime)}&endDateTime=${encodeURIComponent(endDateTime)}`)
  //     .pipe(
  //       tap(response => this.logResponse('API Response', response)),
  //       catchError(this.logger.handleE)
  //     );
  // }

  getLocations(filter: GenericFilterRequest, pageableRequest: PageableRequest): Observable<ApiResponse<Page<Location>>> {
    this.logger.log(ApiServiceLogMessages.GET_LOCATIONS, { filter, pageableRequest });
    const queryString = pageableRequest.toQueryString();
    return this.http.post<ApiResponse<Page<Location>>>(`${this.baseUrl}/cobuildSpaces/filter${queryString}`, filter)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(error => {
          this.logger.logError('API Error', error);
          return this.logger.handleError(error);
        })
      );
  }

  // ===================== Child information =====================

  /*
  *Get child information by ID.
  */
  getChildById(id: number): Observable<ApiResponse<Child>> {
    this.logger.log(ApiServiceLogMessages.GET_CHILD_BY_ID, { id });
    return this.http.get<ApiResponse<Child>>(`${this.baseUrl}/children/${id}`)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(error => {
          this.logger.logError('API Error', error);
          return this.logger.handleError(error);
        })
      );
  }
}
