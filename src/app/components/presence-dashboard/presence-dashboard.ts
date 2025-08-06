import { Component, OnInit, OnDestroy, ViewChild, Inject } from '@angular/core';
import { API_SERVICE } from '../../services/api';
import { ApiService } from '../../services/api.service';
import { PresenceState } from '../../services/presence-state';
import { SiteEntryPresence, SiteExitPresence, GenericFilterRequest } from '../../models/presence';
import { Subject, of, BehaviorSubject, combineLatest } from 'rxjs';
import { switchMap, tap, catchError } from 'rxjs/operators';
import { FilterControlsComponent } from '../filter-controls/filter-controls';
import { SummaryCardsComponent } from '../summary-cards/summary-cards';
import { PresenceTableComponent } from '../presence-table/presence-table';
import { AiSummaryModal } from '../ai-summary-modal/ai-summary-modal';
import {PRESENCE_DASHBOARD_CONSTANTS, PAGE_SIZE, TABLE_HEADERS_ENTRY, TABLE_HEADERS_EXIT} from './presence-dashboard.constant';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AdvancedFilterComponent } from '../advanced-filter/advanced-filter';
import { TimeIntervalFilter } from '../time-interval-filter/time-interval-filter';

@Component({
  selector: 'app-presence-dashboard',
  standalone: true,
  templateUrl: './presence-dashboard.html',
  styleUrls: ['./presence-dashboard.css'],
  imports: [AdvancedFilterComponent, FilterControlsComponent, SummaryCardsComponent, PresenceTableComponent, AiSummaryModal, HttpClientModule, CommonModule, TimeIntervalFilter]
})
export class PresenceDashboardComponent implements OnInit, OnDestroy {
  private readonly soonMinutes = 5;
  private readonly destroy$ = new Subject<void>();
  private readonly page$ = new BehaviorSubject<number>(0);
  private readonly startDate$ = new BehaviorSubject<string>(PRESENCE_DASHBOARD_CONSTANTS.startDate);
  private readonly endDate$ = new BehaviorSubject<string>(PRESENCE_DASHBOARD_CONSTANTS.endDate);
  private isLastPage = false;
  public loadingMore = false;

  @ViewChild('aiSummaryModal') aiSummaryModal!: AiSummaryModal;

  constructor(
    @Inject(API_SERVICE) private readonly apiService: ApiService,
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
      ? TABLE_HEADERS_ENTRY
      : TABLE_HEADERS_EXIT;
  }

  ngOnInit(): void {
    this.presenceState.setView('entry');

    combineLatest([this.presenceState.view, this.presenceState.isFiltered, this.presenceState.filters, this.startDate$, this.endDate$]).pipe(
      tap(() => this.resetData()),
      switchMap(([view, isFiltered, filters, startDate, endDate]) =>
        this.page$.pipe(
          switchMap(page => {
            this.presenceState.setLoading(true);

            if (isFiltered) {
              if (view === 'entry') {
                return this.apiService.filterEntryPresences(filters, page, PAGE_SIZE);
              } else {
                return this.apiService.filterExitPresences(filters, page, PAGE_SIZE);
              }
            } else {
              if (view === 'entry') {
                return this.apiService.getEntryPresencesBetweenDates(startDate, endDate, page, 20);
              } else {
                return this.apiService.getExitPresencesBetweenDates(startDate, endDate, page, 20);
              }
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
        this.isLastPage = response.data.last;
        if (this.page$.value === 0) {
          this.presenceState.setPresences(response.data.content as (SiteEntryPresence | SiteExitPresence)[]);
        } else {
          this.presenceState.addPresences(response.data.content as (SiteEntryPresence | SiteExitPresence)[]);
        }
      }
      this.presenceState.setLoading(false);
      this.loadingMore = false;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private resetData(): void {
    this.presenceState.setPresences([]);
    this.page$.next(0);
    this.isLastPage = false;
  }

  loadMoreData(): void {
    if (this.isLoading || this.isLastPage || this.loadingMore) {
      return;
    }
    this.loadingMore = true;
    this.page$.next(this.page$.value + 1);
  }

  setView(view: 'entry' | 'exit'): void {
    this.presenceState.setView(view);
  }

  onModuleCardSelected(module: string): void {
    const request: GenericFilterRequest = {
      filters: {
        'presence.session.module.title': {
          operator: 'like',
          values: [module],
        },
        'presence.reservationDate': {
          operator: 'between',
          from: PRESENCE_DASHBOARD_CONSTANTS.startDate,
          to: PRESENCE_DASHBOARD_CONSTANTS.endDate
        },
      },
    };
    this.onFilterChange(request);
  }

  onFilterChange(newFilters: GenericFilterRequest): void {
    this.presenceState.setFiltered(true);
    this.presenceState.setFilters(newFilters);
  }

  onDateTimeChange({ start, end }: { start: Date, end: Date }): void {
    const pad = (n: number) => n.toString().padStart(2, '0');
    const formattedStart = `${start.getFullYear()}-${pad(start.getMonth() + 1)}-${pad(start.getDate())}T${pad(start.getHours())}:${pad(start.getMinutes())}:${pad(start.getSeconds())}`;
    const formattedEnd = `${end.getFullYear()}-${pad(end.getMonth() + 1)}-${pad(end.getDate())}T${pad(end.getHours())}:${pad(end.getMinutes())}:${pad(end.getSeconds())}`;

    this.startDate$.next(formattedStart);
    this.endDate$.next(formattedEnd);
  }
}
