import { HttpParams } from '@angular/common/http';
import { GenericFilterRequest } from '../models/generic-filter-request';
import { Page } from '../models/api-response';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SiteEntryPresence, SiteExitPresence } from '../models/presence';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class JsonServerApiService {
  private readonly baseUrl = `${environment.MockApiUrl}`;

  constructor(private http: HttpClient) {}

  getAllEntryPresences(): Observable<SiteEntryPresence[]> {
    return this.http.get<SiteEntryPresence[]>(`${this.baseUrl}/siteEntryPresences`);
  }

  getAllExitPresences(): Observable<SiteExitPresence[]> {
    return this.http.get<SiteExitPresence[]>(`${this.baseUrl}/siteExitPresences`);
  }

  updateEntryPresence(id: number, updates: Partial<SiteEntryPresence>): Observable<SiteEntryPresence> {
    return this.http.patch<SiteEntryPresence>(`${this.baseUrl}/siteEntryPresences/${id}`, updates);
  }

  updateExitPresence(id: number, updates: Partial<SiteExitPresence>): Observable<SiteExitPresence> {
    return this.http.patch<SiteExitPresence>(`${this.baseUrl}/siteExitPresences/${id}`, updates);
  }

  // Add more CRUD methods as needed for your app

  // ===================== Site Entry Presence =====================

  createEntryPresence(dto: SiteEntryPresence): Observable<SiteEntryPresence> {
    return this.http.post<SiteEntryPresence>(`${this.baseUrl}/siteEntryPresences`, dto);
  }

  getEntryPresenceById(id: number): Observable<SiteEntryPresence> {
    return this.http.get<SiteEntryPresence>(`${this.baseUrl}/siteEntryPresences/${id}`);
  }

  deleteEntryPresence(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/siteEntryPresences/${id}`);
  }


  getEntryPresencesByDate(date: string, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    return this.getAllEntryPresences().pipe(
      map(list => {
        const filtered = list.filter(e => e.presence.reservationDate === date);
        const paged = filtered.slice(page * size, (page + 1) * size);
        return {
          content: paged,
          pageable: null,
          last: (page + 1) * size >= filtered.length,
          totalPages: Math.ceil(filtered.length / size),
          totalElements: filtered.length,
          size,
          number: page,
          sort: null,
          first: page === 0,
          numberOfElements: paged.length,
          empty: paged.length === 0
        };
      })
    );
  }

  filterEntryPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    // Only supports top-level equality filters for demo
    return this.getAllEntryPresences().pipe(
      map(list => {
        let filtered = list;
        if (filter && filter.filters) {
          Object.entries(filter.filters).forEach(([key, criteria]) => {
            if (
              criteria.operator === 'eq' &&
              Array.isArray(criteria.values) &&
              criteria.values !== undefined &&
              criteria.values.length > 0
            ) {
              filtered = filtered.filter(e => (e as any)[key] === criteria.values![0]);
            }
          });
        }
        const paged = filtered.slice(page * size, (page + 1) * size);
        return {
          content: paged,
          pageable: null,
          last: (page + 1) * size >= filtered.length,
          totalPages: Math.ceil(filtered.length / size),
          totalElements: filtered.length,
          size,
          number: page,
          sort: null,
          first: page === 0,
          numberOfElements: paged.length,
          empty: paged.length === 0
        };
      })
    );
  }

  getEntryPresencesBetweenDates(startDate: string, endDate: string, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    return this.getAllEntryPresences().pipe(
      map(list => {
        const filtered = list.filter(e => e.presence.reservationDate >= startDate && e.presence.reservationDate <= endDate);
        const paged = filtered.slice(page * size, (page + 1) * size);
        return {
          content: paged,
          pageable: null,
          last: (page + 1) * size >= filtered.length,
          totalPages: Math.ceil(filtered.length / size),
          totalElements: filtered.length,
          size,
          number: page,
          sort: null,
          first: page === 0,
          numberOfElements: paged.length,
          empty: paged.length === 0
        };
      })
    );
  }

  updatePresenceStatus(presenceId: number, status: 'PRESENT' | 'ABSENT'): Observable<SiteEntryPresence> {
    // Patch the nested presence.status property
    return this.http.patch<SiteEntryPresence>(`${this.baseUrl}/siteEntryPresences/${presenceId}`, { presence: { status } });
  }

  // ===================== Site Exit Presence =====================

  createExitPresence(dto: SiteExitPresence): Observable<SiteExitPresence> {
    return this.http.post<SiteExitPresence>(`${this.baseUrl}/siteExitPresences`, dto);
  }

  getExitPresenceById(id: number): Observable<SiteExitPresence> {
    return this.http.get<SiteExitPresence>(`${this.baseUrl}/siteExitPresences/${id}`);
  }

  deleteExitPresence(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/siteExitPresences/${id}`);
  }


  getExitPresencesByDate(date: string, page: number, size: number): Observable<Page<SiteExitPresence>> {
    return this.getAllExitPresences().pipe(
      map(list => {
        const filtered = list.filter(e => e.presence.reservationDate === date);
        const paged = filtered.slice(page * size, (page + 1) * size);
        return {
          content: paged,
          pageable: null,
          last: (page + 1) * size >= filtered.length,
          totalPages: Math.ceil(filtered.length / size),
          totalElements: filtered.length,
          size,
          number: page,
          sort: null,
          first: page === 0,
          numberOfElements: paged.length,
          empty: paged.length === 0
        };
      })
    );
  }

  filterExitPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteExitPresence>> {
    // Only supports top-level equality filters for demo
    return this.getAllExitPresences().pipe(
      map(list => {
        let filtered = list;
        if (filter && filter.filters) {
          Object.entries(filter.filters).forEach(([key, criteria]) => {
            if (criteria.operator === 'eq' && Array.isArray(criteria.values) && criteria.values !== undefined && criteria.values.length > 0) {
              filtered = filtered.filter(e => (e as any)[key] === criteria.values![0]);
            }
          });
        }
        const paged = filtered.slice(page * size, (page + 1) * size);
        return {
          content: paged,
          pageable: null,
          last: (page + 1) * size >= filtered.length,
          totalPages: Math.ceil(filtered.length / size),
          totalElements: filtered.length,
          size,
          number: page,
          sort: null,
          first: page === 0,
          numberOfElements: paged.length,
          empty: paged.length === 0
        };
      })
    );
  }

  getExitPresencesBetweenDates(startDate: string, endDate: string, page: number, size: number): Observable<Page<SiteExitPresence>> {
    return this.getAllExitPresences().pipe(
      map(list => {
        const filtered = list.filter(e => e.presence.reservationDate >= startDate && e.presence.reservationDate <= endDate);
        const paged = filtered.slice(page * size, (page + 1) * size);
        return {
          content: paged,
          pageable: null,
          last: (page + 1) * size >= filtered.length,
          totalPages: Math.ceil(filtered.length / size),
          totalElements: filtered.length,
          size,
          number: page,
          sort: null,
          first: page === 0,
          numberOfElements: paged.length,
          empty: paged.length === 0
        };
      })
    );
  }

  
}
