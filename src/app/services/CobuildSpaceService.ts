import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, tap } from 'rxjs';
import { GenericFilterRequest } from '../models/generic-filter-request';
import { PageableRequest } from '../models/PageableRequest';
import { ApiResponse, Page } from '../models/api-response';
import { ApiServiceLogMessages } from './api.service.log_messages';
import { LoggerService } from './logger.service';
import { environment } from '../../environments/environment.prod';
import { CobuildSpaceDto } from './OrganisateurService';

export interface CobuildSpace {
  spaceId: number;
  name: string;
  address: string;
  actif: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CobuildSpaceService {
  private readonly baseUrl = `${environment.apiUrl}/cobuildSpaces`;

  constructor(private readonly http: HttpClient,
    private readonly logger: LoggerService
  ) { }

  getAllCobuildSpaces(): Observable<CobuildSpace[]> {
    return this.http.get<CobuildSpace[]>(this.baseUrl);
  }

  getLocations(filter: GenericFilterRequest, pageableRequest: PageableRequest): Observable<ApiResponse<Page<CobuildSpaceDto>>> {
    this.logger.log(ApiServiceLogMessages.GET_LOCATIONS, { filter, pageableRequest });
    const queryString = pageableRequest.toQueryString();
    return this.http.post<ApiResponse<Page<CobuildSpaceDto>>>(`${this.baseUrl}/cobuildSpaces/filter${queryString}`, filter)
      .pipe(
        tap(response => this.logger.logResponse('API Response', response)),
        catchError(error => {
          this.logger.logError('API Error', error);
          return this.logger.handleError(error);
        })
      );
  }
}
