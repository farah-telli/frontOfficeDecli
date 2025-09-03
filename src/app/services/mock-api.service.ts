import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { GenericFilterRequest } from '../models/generic-filter-request';
import { SiteEntryPresence, SiteExitPresence } from '../models/presence';
import { ApiResponse, Page } from '../models/api-response';
import { MOCK_ENTRY_PAGE, MOCK_EXIT_PAGE, MOCK_ENTRY_PRESENCES, MOCK_EXIT_PRESENCES } from './mock-data';

@Injectable({
  providedIn: 'root'
})
export class MockApiService {

  constructor() { }

  // ===================== Site Entry Presence =====================

  createEntryPresence(dto: SiteEntryPresence): Observable<ApiResponse<SiteEntryPresence>> {
    return of({ success: true, message: 'Mock: Entry presence created', data: dto, error: null, timestamp: new Date().toISOString() });
  }

  getEntryPresenceById(id: number): Observable<ApiResponse<SiteEntryPresence>> {
    const found = MOCK_ENTRY_PRESENCES.find(e => e.id === id);
    if (found) {
      return of({ success: true, message: 'Mock: Found', data: found, error: null, timestamp: new Date().toISOString() });
    } else {
      // Return a dummy object or throw error. Here, throw error for not found.
      return throwError(() => new Error('Mock: Entry presence not found'));
    }
  }

  getAllEntryPresences(page: number, size: number): Observable<Page<SiteEntryPresence>> {
    return of(MOCK_ENTRY_PAGE);
  }

  updateEntryPresence(id: number, dto: SiteEntryPresence): Observable<ApiResponse<SiteEntryPresence>> {
    return of({ success: true, message: 'Mock: Entry presence updated', data: dto, error: null, timestamp: new Date().toISOString() });
  }

  partialUpdateEntryPresence(id: number, updates: Partial<SiteEntryPresence>): Observable<ApiResponse<SiteEntryPresence>> {
    const idx = MOCK_ENTRY_PRESENCES.findIndex(e => e.id === id);
    if (idx !== -1) {
      MOCK_ENTRY_PRESENCES[idx] = { ...MOCK_ENTRY_PRESENCES[idx], ...updates };
      return of({ success: true, message: 'Mock: Entry presence partially updated', data: MOCK_ENTRY_PRESENCES[idx], error: null, timestamp: new Date().toISOString() });
    } else {
      return throwError(() => new Error('Mock: Entry presence not found'));
    }
  }

  deleteEntryPresence(id: number): Observable<ApiResponse<void>> {
    return of({ success: true, message: 'Mock: Entry presence deleted', data: undefined, error: null, timestamp: new Date().toISOString() });
  }

  getEntryPresencesByDate(date: string, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    // Just return all for mock
    return of(MOCK_ENTRY_PAGE);
  }

  filterEntryPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    return of(MOCK_ENTRY_PAGE);
  }

  getEntryPresencesBetweenDates(startDate: string, endDate: string, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    return of(MOCK_ENTRY_PAGE);
  }

  updatePresenceStatus(presenceId: number, status: 'PRESENT' | 'ABSENT'): Observable<ApiResponse<any>> {
    const idx = MOCK_ENTRY_PRESENCES.findIndex(e => e.presence.id === presenceId);
    if (idx !== -1) {
      MOCK_ENTRY_PRESENCES[idx] = {
        ...MOCK_ENTRY_PRESENCES[idx],
        presence: {
          ...MOCK_ENTRY_PRESENCES[idx].presence,
          status
        }
      };
      return of({ success: true, message: 'Mock: Presence status updated', data: { id: presenceId, status }, error: null, timestamp: new Date().toISOString() });
    } else {
      return throwError(() => new Error('Mock: Entry presence not found'));
    }
  }

  // ===================== Site Exit Presence =====================

  createExitPresence(dto: SiteExitPresence): Observable<ApiResponse<SiteExitPresence>> {
    return of({ success: true, message: 'Mock: Exit presence created', data: dto, error: null, timestamp: new Date().toISOString() });
  }

  getExitPresenceById(id: number): Observable<ApiResponse<SiteExitPresence>> {
    const found = MOCK_EXIT_PRESENCES.find(e => e.id === id);
    if (found) {
      return of({ success: true, message: 'Mock: Found', data: found, error: null, timestamp: new Date().toISOString() });
    } else {
      return throwError(() => new Error('Mock: Exit presence not found'));
    }
  }

  getAllExitPresences(page: number, size: number): Observable<Page<SiteExitPresence>> {
    return of(MOCK_EXIT_PAGE);
  }

  updateExitPresence(id: number, dto: SiteExitPresence): Observable<ApiResponse<SiteExitPresence>> {
    return of({ success: true, message: 'Mock: Exit presence updated', data: dto, error: null, timestamp: new Date().toISOString() });
  }

  partialUpdateExitPresence(id: number, updates: Partial<SiteExitPresence>): Observable<ApiResponse<SiteExitPresence>> {
    const idx = MOCK_EXIT_PRESENCES.findIndex(e => e.id === id);
    if (idx !== -1) {
      MOCK_EXIT_PRESENCES[idx] = { ...MOCK_EXIT_PRESENCES[idx], ...updates };
      return of({ success: true, message: 'Mock: Exit presence partially updated', data: MOCK_EXIT_PRESENCES[idx], error: null, timestamp: new Date().toISOString() });
    } else {
      return throwError(() => new Error('Mock: Exit presence not found'));
    }
  }

  deleteExitPresence(id: number): Observable<ApiResponse<void>> {
    return of({ success: true, message: 'Mock: Exit presence deleted', data: undefined, error: null, timestamp: new Date().toISOString() });
  }

  getExitPresencesByDate(date: string, page: number, size: number): Observable<Page<SiteExitPresence>> {
    // Just return all for mock
    return of(MOCK_EXIT_PAGE);
  }

  filterExitPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteExitPresence>> {
    return of(MOCK_EXIT_PAGE);
  }

  getExitPresencesBetweenDates(startDate: string, endDate: string, page: number, size: number): Observable<Page<SiteExitPresence>> {
    return of(MOCK_EXIT_PAGE);
  }
}
