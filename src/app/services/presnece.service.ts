import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, tap } from 'rxjs';
import { PupilMonitoringData } from '../models/child';
import { environment } from '../../environments/environment';
import { ApiServiceLogMessages } from './api.service.log_messages';
import { ApiResponse, Page } from '../models/api-response';
import { LoggerService } from './logger.service';
import { GenericFilterRequest } from '../models/generic-filter-request';
import { PageableRequest } from '../models/PageableRequest';

@Injectable({
    providedIn: 'root'
})
export class PresenceService {
    private readonly baseUrl = environment.apiUrl;

    constructor(private readonly http: HttpClient,
        private readonly logger: LoggerService
    ) { }

    presenceFilter(filter: GenericFilterRequest, pageableRequest: PageableRequest): Observable<ApiResponse<Page<PupilMonitoringData>>> {
        this.logger.log(ApiServiceLogMessages.FILTER_PRESENCE, { filter, pageableRequest });
        const queryString = pageableRequest.toQueryString();
        return this.http.post<ApiResponse<Page<PupilMonitoringData>>>(`${this.baseUrl}/presence/filter${queryString}`, filter)
            .pipe(
                tap(response => this.logger.logResponse('API Response', response)),
                catchError(this.logger.handleError)
            );
    }

    partialUpdatePresence(id: number, updates: Partial<PupilMonitoringData>): Observable<ApiResponse<PupilMonitoringData>> {
        this.logger.log(ApiServiceLogMessages.UPDATE_PRESENCE, { id, updates });
        return this.http.patch<ApiResponse<PupilMonitoringData>>(`${this.baseUrl}/presence/${id}`, updates)
            .pipe(
                tap(response => this.logger.logResponse('API Response', response)),
                catchError(this.logger.handleError)
            );
    }
}
