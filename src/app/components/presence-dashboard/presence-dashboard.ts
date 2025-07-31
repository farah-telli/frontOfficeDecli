import { Component, OnInit, OnDestroy, ViewChild, Inject } from '@angular/core';
import { API_SERVICE } from '../../services/api';
import { ApiService } from '../../services/api.service';
import { PresenceState } from '../../services/presence-state';
import { SiteEntryPresence, SiteExitPresence, GenericFilterRequest, FilterCriteria } from '../../models/presence';
import { Subject, of, BehaviorSubject, combineLatest } from 'rxjs';
import { switchMap, tap, catchError } from 'rxjs/operators';
import { FilterControlsComponent } from '../filter-controls/filter-controls';
import { SummaryCardsComponent } from '../summary-cards/summary-cards';
import { PresenceTableComponent } from '../presence-table/presence-table';
import { AiSummaryModal } from '../ai-summary-modal/ai-summary-modal';
import {PRESENCE_DASHBOARD_CONSTANTS} from './presence-dashboard.constant';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AdvancedFilterComponent } from '../advanced-filter/advanced-filter';

@Component({
  selector: 'app-presence-dashboard',
  standalone: true,
  templateUrl: './presence-dashboard.html',
  styleUrls: ['./presence-dashboard.css'],
  imports: [AdvancedFilterComponent, FilterControlsComponent, SummaryCardsComponent, PresenceTableComponent, AiSummaryModal, HttpClientModule, CommonModule]
})
export class PresenceDashboardComponent implements OnInit, OnDestroy {
  private soonMinutes = 5;
  private destroy$ = new Subject<void>();
  private page$ = new BehaviorSubject<number>(0);

  @ViewChild('aiSummaryModal') aiSummaryModal!: AiSummaryModal;

  constructor(
    @Inject(API_SERVICE) private apiService: ApiService,
    public presenceState: PresenceState
  ) { }

  openSummaryModal() {
    console.log('[AI Modal] openSummaryModal called.');
    if (this.aiSummaryModal) {
      this.presenceState.presences.subscribe(presences => {
        this.aiSummaryModal.currentFilteredData = presences;
      });
      this.presenceState.filters.subscribe(filters => {
        this.aiSummaryModal.filters = filters;
      });
      this.aiSummaryModal.openModal();
    }
  }

  get view(): 'entry' | 'exit' {
    let currentView: 'entry' | 'exit' = 'entry';
    this.presenceState.view.subscribe(view => currentView = view).unsubscribe();
    return currentView;
  }

  get presences(): (SiteEntryPresence | SiteExitPresence)[] {
    let presences: (SiteEntryPresence | SiteExitPresence)[] = [];
    this.presenceState.presences.subscribe(p => presences = p).unsubscribe();
    return presences;
  }

  get entryPresences(): SiteEntryPresence[] {
    return this.presences as SiteEntryPresence[];
  }

  get isLoading(): boolean {
    let loading = false;
    this.presenceState.loading.subscribe(l => loading = l).unsubscribe();
    return loading;
  }

  get filteredData(): any[] {
    return this.presences;
  }

  get filters(): any {
    let filters: GenericFilterRequest = {};
    this.presenceState.filters.subscribe(f => filters = f).unsubscribe();
    return filters;
  }

  get headers(): string[] {
    return this.view === 'entry'
      ? ['Child Name', 'Parent Name', 'Module', 'Location', 'Entry Time', 'Status']
      : ['Child Name', 'Pickup Person', 'Module', 'Location', 'Exit Time', 'ID Verified'];
  }

  ngOnInit(): void {
    this.presenceState.setView('entry');
    this.loadInitialData();

    this.presenceState.filters.pipe(
      tap(() => this.resetData()),
      switchMap(filters =>
        this.page$.pipe(
          switchMap(page => {
            this.presenceState.setLoading(true);
            const view = this.view;

            if (Object.keys(filters).length === 0) {
              const today = new Date().toISOString().slice(0, 10);
              const tomorrow = () => {
                const date = new Date();
                date.setDate(date.getDate() + 1);
                date.setHours(23, 59, 59, 999);
                return date.toISOString();
              };
              if (view === 'entry') {
                return this.apiService.getEntryPresencesBetweenDates(PRESENCE_DASHBOARD_CONSTANTS.startDate, PRESENCE_DASHBOARD_CONSTANTS.endDate, page, 20);
              } else {
                return this.apiService.getExitPresencesBetweenDates(PRESENCE_DASHBOARD_CONSTANTS.startDate, PRESENCE_DASHBOARD_CONSTANTS.endDate, page, 20);
              }
            }

            if (view === 'entry') {
              return this.apiService.filterEntryPresences(filters, page, 20);
            } else {
              return this.apiService.filterExitPresences(filters, page, 20);
            }
          }),
          catchError(() => {
            this.presenceState.setLoading(false);
            return of({ success: false, message: 'An error occurred', data: { content: [], last: true, totalPages: 0, totalElements: 0, size: 0, number: 0, sort: null, first: true, numberOfElements: 0, empty: true, pageable: null }, error: null, timestamp: new Date().toISOString() });
          })
        )
      ),
    ).subscribe(response => {
      if (response.success) {
        if (this.page$.value === 0) {
          this.presenceState.setPresences(response.data.content as (SiteEntryPresence | SiteExitPresence)[]);
        } else {
          this.presenceState.addPresences(response.data.content as (SiteEntryPresence | SiteExitPresence)[]);
        }
      }
      this.presenceState.setLoading(false);
    });
  }

  private loadInitialData(): void {
    this.resetData();
    this.page$.pipe(
      switchMap(page => {
        this.presenceState.setLoading(true);
        const today = new Date().toISOString().slice(0, 10);
        if (this.view === 'entry') {
          return this.apiService.getEntryPresencesBetweenDates(today, today, page, 20);
        } else {
          return this.apiService.getExitPresencesBetweenDates(today, today, page, 20);
        }
      }),
      catchError(() => {
        this.presenceState.setLoading(false);
        return of({ success: false, message: 'An error occurred', data: { content: [], last: true, totalPages: 0, totalElements: 0, size: 0, number: 0, sort: null, first: true, numberOfElements: 0, empty: true, pageable: null }, error: null, timestamp: new Date().toISOString() });
      })
    ).subscribe(response => {
      if (response.success) {
        this.presenceState.setPresences(response.data.content as (SiteEntryPresence | SiteExitPresence)[]);
      }
      this.presenceState.setLoading(false);
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private resetData(): void {
    this.presenceState.setPresences([]);
    this.page$.next(0);
  }

  loadMoreData(): void {
    let loading = false;
    this.presenceState.loading.subscribe(l => loading = l).unsubscribe();
    if (loading) return;
    this.page$.next(this.page$.value + 1);
  }

  setView(view: 'entry' | 'exit'): void {
    this.presenceState.setView(view);
  }

  onModuleCardSelected(module: string) {
    const now = new Date();
    const soon = new Date(now.getTime() + this.soonMinutes * 60 * 1000);
    const request: GenericFilterRequest = { filters: {} };
    if (!request.filters) request.filters = {};

    request.filters['presence.session.module.title'] = { operator: 'like', values: [module] };

    request.filters['presence.session.date'] = { operator: 'eq', values: [now.toISOString().slice(0, 10)] };

    request.filters['presence.session.startTime'] = {
      operator: 'between',
      from: now.toTimeString().slice(0, 8),
      to: soon.toTimeString().slice(0, 8)
    };

    this.presenceState.setFilters(request);
    this.resetData();
  }

  onFilterChange(newFilters: any): void {
    const request: GenericFilterRequest = { filters: {} };
    const now = new Date();
    now.setMinutes(now.getMinutes() - 10);
    const nowStr = now.toTimeString().slice(0, 8);
    if (!request.filters) {
      request.filters = {};
    }

    if (newFilters.startDateTime && newFilters.endDateTime) {
      // Check if date is in YYYY-MM-DD format (no time)
      const isDateOnly = (dateStr: string) => /^\d{4}-\d{2}-\d{2}$/.test(dateStr);

      let from = newFilters.startDateTime;
      let to = newFilters.endDateTime;

      if (isDateOnly(from)) {
        // Set 'from' to current time minus 10 minutes if today, else 00:00:00
        const todayStr = new Date().toISOString().slice(0, 10);
        if (from === todayStr) {
          from = `${from}T${nowStr}`;
        } else {
          from = `${from}T00:00:00`;
        }
      }
      if (isDateOnly(to)) {
        to = `${to}T23:59:59`;
      }

      request.filters['presence.reservationDate'] = {
        operator: 'between',
        from,
        to
      };
    } else {
      const startDate = new Date();
      const endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + 1);
      request.filters['presence.reservationDate'] = {
        operator: 'between',
        from: `${startDate.toISOString().slice(0, 10)}T${nowStr}`,
        to: `${endDate.toISOString().slice(0, 10)}T23:59:59`
      };
    }

    if (newFilters.location) {
      request.filters['site.name'] = { operator: 'like', values: [newFilters.location] };
    }
    if (newFilters.module) {
      request.filters['session.module.title'] = { operator: 'like', values: [newFilters.module] };
    }
    this.presenceState.setFilters(request);
  }
}
