import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { GenericFilterRequest, SiteEntryPresence, SiteExitPresence, Page } from '../models/presence';
import { MOCK_ENTRY_PAGE, MOCK_EXIT_PAGE } from './mock-data';

@Injectable({
  providedIn: 'root'
})
export class MockApiService {

  constructor() { }

  filterEntryPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    return of(MOCK_ENTRY_PAGE);
  }

  filterExitPresences(filter: GenericFilterRequest, page: number, size: number): Observable<Page<SiteExitPresence>> {
    return of(MOCK_EXIT_PAGE);
  }

  getEntryPresencesBetweenDates(startDate: string, endDate: string, page: number, size: number): Observable<Page<SiteEntryPresence>> {
    return of(MOCK_ENTRY_PAGE);
  }

  getExitPresencesBetweenDates(startDate: string, endDate: string, page: number, size: number): Observable<Page<SiteExitPresence>> {
    return of(MOCK_EXIT_PAGE);
  }
}
