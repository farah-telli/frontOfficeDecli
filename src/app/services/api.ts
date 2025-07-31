import { InjectionToken } from '@angular/core';
import { environment } from '../../environments/environment';
import { ApiService } from './api.service';
import { MockApiService } from './mock-api.service';
import { JsonServerApiService } from './json-server-api.service';

export const API_SERVICE = new InjectionToken<ApiService>('api.service');

export const ApiServiceProvider = {
  provide: API_SERVICE,
  useClass: environment.production ? ApiService : MockApiService
};
