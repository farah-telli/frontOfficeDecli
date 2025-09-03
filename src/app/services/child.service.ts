import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, tap } from 'rxjs';
import { Child } from '../models/child';
import { environment } from '../../environments/environment';
import { ApiServiceLogMessages } from './api.service.log_messages';
import { LoggerService } from './logger.service';
import { ApiResponse} from '../models/api-response';

@Injectable({
  providedIn: 'root'
})
export class ChildService {
  private readonly baseUrl = environment.apiUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly logger: LoggerService
  ) { }

  getChildById(id: number): Observable<ApiResponse<Child>> {
  this.logger.log(ApiServiceLogMessages.GET_CHILD_BY_ID, { id });
    return this.http.get<ApiResponse<Child>>(`${this.baseUrl}/presences/child/${id}`)
      .pipe(
  tap(response => this.logger.logResponse('API Response', response)),
        catchError(error => {
          this.logger.logError('API Error', error);
          return this.logger.handleError(error);
        })
      );
  }

}


