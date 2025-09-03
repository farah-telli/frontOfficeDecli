import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { SiteEntryPresence, SiteExitPresence } from '../models/presence';
import {  Page } from '../models/api-response';
import { GenericFilterRequest } from '../models/generic-filter-request';


@Injectable({
  providedIn: 'root'
})
export class PresenceState {
  private readonly presences$ = new BehaviorSubject<(SiteEntryPresence | SiteExitPresence)[]>([]);
  private readonly filters$ = new BehaviorSubject<GenericFilterRequest>(new GenericFilterRequest());
  private readonly view$ = new BehaviorSubject<'entry' | 'exit'>('entry');
  private readonly loading$ = new BehaviorSubject<boolean>(false);
  private readonly isFiltered$ = new BehaviorSubject<boolean>(false);
  private readonly page$ = new BehaviorSubject<Page<SiteEntryPresence | SiteExitPresence> | null>(null);

  get presences(): Observable<(SiteEntryPresence | SiteExitPresence)[]> {
    return this.presences$.asObservable();
  }

  get filters(): Observable<GenericFilterRequest> {
    return this.filters$.asObservable();
  }

  get view(): Observable<'entry' | 'exit'> {
    return this.view$.asObservable();
  }

  get loading(): Observable<boolean> {
    return this.loading$.asObservable();
  }

  get isFiltered(): Observable<boolean> {
    return this.isFiltered$.asObservable();
  }

  get page(): Observable<Page<SiteEntryPresence | SiteExitPresence> | null> {
    return this.page$.asObservable();
  }

  setPresences(presences: (SiteEntryPresence | SiteExitPresence)[]): void {
    this.presences$.next(presences);
  }

  addPresences(presences: (SiteEntryPresence | SiteExitPresence)[]): void {
    this.presences$.next([...this.presences$.value, ...presences]);
  }

  setFilters(filters: GenericFilterRequest): void {
    this.filters$.next(filters);
  }

  setView(view: 'entry' | 'exit'): void {
    this.view$.next(view);
  }

  setLoading(loading: boolean): void {
    this.loading$.next(loading);
  }

  setFiltered(isFiltered: boolean): void {
    this.isFiltered$.next(isFiltered);
  }

  setPage(page: Page<SiteEntryPresence | SiteExitPresence>): void {
    this.page$.next(page);
  }

  resetState(): void {
    this.presences$.next([]);
    this.filters$.next(new GenericFilterRequest());
    this.isFiltered$.next(false);
    this.page$.next(null);
  }
}
