import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ModuleSession, Page } from '../models/ModuleSession';


export interface CancelWeekRequest {
  startDate: string; // yyyy-MM-dd
  moduleId: number;
  coBuildSpaceId: number;
}

@Injectable({
  providedIn: 'root',
})
export class ModuleSessionService {
  private readonly baseUrl = 'http://localhost:8089/declitech/api/moduleSessions';

  constructor(private http: HttpClient) {}

getAllSessions(): Observable<ModuleSession[]> {
  return this.http.get<ModuleSession[]>(`${this.baseUrl}/response`);
}

  activerSession(id: number): Observable<ModuleSession> {
    const url = `${this.baseUrl}/${id}/activate`;
    return this.http.patch<ModuleSession>(url, {}); 
  }

    desactiverSession(id: number): Observable<ModuleSession> {
    const url = `${this.baseUrl}/${id}/deactivate`;
    return this.http.patch<ModuleSession>(url, {});
  }


    annulerSeance(request: CancelWeekRequest): Observable<ModuleSession[]> {
    return this.http.post<ModuleSession[]>(`${this.baseUrl}/cancelByWeek`, request);
  }
}

