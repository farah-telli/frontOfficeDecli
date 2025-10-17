import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, tap } from 'rxjs';
import { Child, PupilMonitoringData } from '../models/child';
import { environment } from '../../environments/environment';
import { ApiServiceLogMessages } from './api.service.log_messages';
import { ApiResponse, Page } from '../models/api-response';
import { LoggerService } from './logger.service';
import { GenericFilterRequest } from '../models/generic-filter-request';
import { PageableRequest } from '../models/PageableRequest';

@Injectable({
    providedIn: 'root'
})
export class ChildService {
    private readonly baseUrl = environment.apiUrl;

    constructor(private readonly http: HttpClient,
        private readonly logger: LoggerService
    ) { }

    getChildById(id: number): Observable<ApiResponse<Child>> {
        this.logger.log(ApiServiceLogMessages.GET_CHILD_BY_ID, { id });
        return this.http.get<ApiResponse<Child>>(`${this.baseUrl}/children/${id}`)
            .pipe(
                tap(response => this.logger.logResponse('API Response', response)),
                catchError(error => {
                    this.logger.logResponse('API Error', error);
                    return this.logger.handleError(error);
                })
            );
    }

    filterChild(filter: GenericFilterRequest, pageableRequest: PageableRequest): Observable<ApiResponse<Page<PupilMonitoringData>>> {
        this.logger.log(ApiServiceLogMessages.FILTER_CHILD, { filter, pageableRequest });
        const queryString = pageableRequest.toQueryString();
        return this.http.post<ApiResponse<Page<PupilMonitoringData>>>(`${this.baseUrl}/children/tracking${queryString}`, filter)
            .pipe(
                tap(response => this.logger.logResponse('API Response', response)),
                catchError(this.logger.handleError)
            );
    }

    partialUpdateChild(id: number, updates: Partial<Child>): Observable<ApiResponse<Child>> {
        this.logger.log(ApiServiceLogMessages.PARTIAL_UPDATE_CHILD, { id, updates });
        return this.http.patch<ApiResponse<Child>>(`${this.baseUrl}/children/${id}`, updates)
            .pipe(
                tap(response => this.logger.logResponse('API Response', response)),
                catchError(this.logger.handleError)
            );
    }


}


