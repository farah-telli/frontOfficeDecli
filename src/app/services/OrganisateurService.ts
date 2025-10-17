import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { catchError, tap, finalize } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { LoggerService } from './logger.service';

// DTOs matching backend responses
export interface OrganisateurReservationDto {
  childName: string;
  parentName: string;
  phone: string;
  moduleName: string;
  cobuildSpaceName: string;
  sessionTime: string;
  sessionDate: Date;
  status: string;
  annule: boolean;
  selected?: boolean;
}

export interface OrganisateurPresenceDto {
  childName: string;
  parentName: string;
  parentPhone: string;
  moduleName: string;
  cobuildSpaceName: string;
  sessionTime: string;
  sessionDate: Date;
  status: string;
  selected?: boolean;
}

export interface OrganisateurPenaltyDto {
  childName: string;
  parentName: string;
  phone: string;
  moduleName: string;
  cobuildSpaceName: string;
  sessionTime: string;
  sessionDate: Date;
  status: string;
  active: boolean;
  selected?: boolean;
}

export interface ParentNonReserveDto {
  parentName: string;
  cin: string;
  email: string;
  childName: string;
  phone: string;
  inscriptionDate: string;
  expirationDate: string;
  status: string;
  selected?: boolean;
}

export interface PenalizeChildRequest {
  childId: number;
  motif: string;
  dureeBlocage: number;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

// 🆕 NEW: Dynamic filter options
export interface ModuleDto {
  id: number;
  title: string;
  description?: string;
  actif: boolean;
}

export interface CobuildSpaceDto {
  spaceId: number;
  name: string;
  address: string;
  actif: boolean;
}

export interface FilterOptionsDto {
  modules: ModuleDto[];
  spaces: CobuildSpaceDto[];
}

@Injectable({
  providedIn: 'root'
})
export class OrganisateurService {
  private readonly apiUrl = `${environment.apiUrl}/organisateur`;
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(
    private http: HttpClient,
    private logger: LoggerService
  ) {}

  // ============================================================================
  // RESERVATIONS
  // ============================================================================

  getReservations(params: {
    searchTerm?: string;
    selectedCoBuildSpace?: string;
    selectedTitre?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    size?: number;
  } = {}): Observable<Page<OrganisateurReservationDto>> {
    this.loadingSubject.next(true);

    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        httpParams = httpParams.set(key, value.toString());
      }
    });

    return this.http.get<Page<OrganisateurReservationDto>>(`${this.apiUrl}/reservations`, { params: httpParams })
      .pipe(
        tap(response => this.logger.log('Reservations loaded', response)),
        catchError(this.logger.handleError),
        finalize(() => this.loadingSubject.next(false))
      );
  }

  // ============================================================================
  // ATTENDANCE (PRESENCE/ABSENCE)
  // ============================================================================

  getAttendance(type: 'presence' | 'absence', params: {
    searchTerm?: string;
    selectedCoBuildSpace?: string;
    selectedTitre?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    size?: number;
  } = {}): Observable<Page<OrganisateurPresenceDto>> {
    this.loadingSubject.next(true);

    let httpParams = new HttpParams().set('type', type);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        httpParams = httpParams.set(key, value.toString());
      }
    });

    return this.http.get<Page<OrganisateurPresenceDto>>(`${this.apiUrl}/attendance`, { params: httpParams })
      .pipe(
        tap(response => this.logger.log('Attendance loaded', response)),
        catchError(this.logger.handleError),
        finalize(() => this.loadingSubject.next(false))
      );
  }

  // ============================================================================
  // PENALISATIONS
  // ============================================================================

  getPenalisations(params: {
    searchTerm?: string;
    selectedCoBuildSpace?: string;
    selectedTitre?: string;
    startDate?: string;
    endDate?: string;
    active?: boolean;
    page?: number;
    size?: number;
  } = {}): Observable<Page<OrganisateurPenaltyDto>> {
    this.loadingSubject.next(true);

    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        httpParams = httpParams.set(key, value.toString());
      }
    });

    return this.http.get<Page<OrganisateurPenaltyDto>>(`${this.apiUrl}/penalisations`, { params: httpParams })
      .pipe(
        tap(response => this.logger.log('Penalisations loaded', response)),
        catchError(this.logger.handleError),
        finalize(() => this.loadingSubject.next(false))
      );
  }

  // ============================================================================
  // NON-RESERVE PARENTS
  // ============================================================================

  getNonRegisteringParents(params: {
    searchTerm?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    size?: number;
  } = {}): Observable<Page<ParentNonReserveDto>> {
    this.loadingSubject.next(true);

    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        httpParams = httpParams.set(key, value.toString());
      }
    });

    return this.http.get<Page<ParentNonReserveDto>>(`${this.apiUrl}/parents/non-reserve`, { params: httpParams })
      .pipe(
        tap(response => this.logger.log('Non-reserve parents loaded', response)),
        catchError(this.logger.handleError),
        finalize(() => this.loadingSubject.next(false))
      );
  }

  // ============================================================================
  // BUSINESS OPERATIONS
  // ============================================================================

  penalizeChild(request: PenalizeChildRequest): Observable<void> {
    this.loadingSubject.next(true);

    return this.http.post<void>(`${this.apiUrl}/penalize`, request)
      .pipe(
        tap(() => this.logger.log('Child penalized', request)),
        catchError(this.logger.handleError),
        finalize(() => this.loadingSubject.next(false))
      );
  }

  cancelSession(sessionId: number, reason: string): Observable<void> {
    this.loadingSubject.next(true);

    const params = new HttpParams().set('reason', reason);

    return this.http.post<void>(`${this.apiUrl}/sessions/${sessionId}/cancel`, {}, { params })
      .pipe(
        tap(() => this.logger.log('Session cancelled', { sessionId, reason })),
        catchError(this.logger.handleError),
        finalize(() => this.loadingSubject.next(false))
      );
  }

  // ============================================================================
  // DYNAMIC FILTER OPTIONS
  // ============================================================================

  getModules(): Observable<ModuleDto[]> {
    return this.http.get<ModuleDto[]>(`${environment.apiUrl}/modules/getactive/active`)
      .pipe(
        tap(response => this.logger.log('Modules loaded', response)),
        catchError(this.logger.handleError)
      );
  }

  getCobuildSpaces(): Observable<CobuildSpaceDto[]> {
    return this.http.get<CobuildSpaceDto[]>(`${environment.apiUrl}/cobuildSpaces`)
      .pipe(
        tap(response => this.logger.log('Cobuild spaces loaded', response)),
        catchError(this.logger.handleError)
      );
  }

  // ============================================================================
  // UTILITY METHODS
  // ============================================================================

  isLoading(): Observable<boolean> {
    return this.loading$;
  }

  // Helper method to build filter parameters
  buildFilterParams(filters: {
    searchTerm?: string;
    selectedCoBuildSpace?: string;
    selectedTitre?: string;
    startDate?: string;
    endDate?: string;
    active?: boolean;
    page?: number;
    size?: number;
  }): { [key: string]: string } {
    const params: { [key: string]: string } = {};

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params[key] = value.toString();
      }
    });

    return params;
  }
}
