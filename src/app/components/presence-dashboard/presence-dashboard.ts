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

    combineLatest([this.presenceState.view, this.presenceState.filters]).pipe(
      tap(() => this.resetData()),
      switchMap(([view, filters]) =>
        this.page$.pipe(
          switchMap(page => {
            this.presenceState.setLoading(true);

            if (view === 'entry') {
              return this.apiService.filterEntryPresences(filters, page, 20);
            } else {
              return this.apiService.filterExitPresences(filters, page, 20);
            }
          }),
          catchError(() => {
            this.presenceState.setLoading(false);
            return of({ content: [], last: true, totalPages: 0, totalElements: 0, size: 0, number: 0, sort: null, first: true, numberOfElements: 0, empty: true, pageable: null });
          })
        )
      ),
    ).subscribe(response => {
      if (this.page$.value === 0) {
        this.presenceState.setPresences(response.content as (SiteEntryPresence | SiteExitPresence)[]);
      } else {
        this.presenceState.addPresences(response.content as (SiteEntryPresence | SiteExitPresence)[]);
      }
      this.presenceState.setLoading(false);
    });

    // Set initial filters
    this.onFilterChange({});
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
    // Build filter for module and "starting soon"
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
    if (!request.filters) {
      request.filters = {};
    }

    if (newFilters.startDate && newFilters.endDate) {
      request.filters['presence.reservationDate'] = {
        operator: 'between',
        from: `${newFilters.startDate}T00:00:00`,
        to: `${newFilters.endDate}T23:59:59`
      };
    } else {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 30);
      const endDate = new Date();
      request.filters['presence.reservationDate'] = {
        operator: 'between',
        from: `${startDate.toISOString().slice(0, 10)}T00:00:00`,
        to: `${endDate.toISOString().slice(0, 10)}T23:59:59`
      };
    }

    if (newFilters.location) {
      request.filters['presence.site.name'] = { operator: 'like', values: [newFilters.location] };
    }
    if (newFilters.module) {
      request.filters['presence.session.module.title'] = { operator: 'like', values: [newFilters.module] };
    }
    this.presenceState.setFilters(request);
  }
}
