import { Component, OnInit, OnDestroy, ViewChild, Inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { API_SERVICE } from '../../services/api';
import { ApiService } from '../../services/api.service';
import { PresenceState } from '../../services/presence-state';
import { SiteEntryPresence, SiteExitPresence } from '../../models/presence';
import { GenericFilterRequest } from '../../models/generic-filter-request';
import { PageableRequest } from '../../models/PageableRequest';
import { Subject, of, BehaviorSubject, combineLatest } from 'rxjs';
import { switchMap, catchError, map, debounceTime, takeUntil, distinctUntilChanged, take } from 'rxjs/operators';
import { ToolbarComponent } from '../toolbar/toolbar';
import { SummaryCardsComponent } from '../summary-cards/summary-cards';
import { PresenceTableComponent } from '../presence-table/presence-table';
import { AiSummaryModal } from '../ai-summary-modal/ai-summary-modal';
import { PRESENCE_DASHBOARD_CONSTANTS, TABLE_HEADERS_ENTRY, TABLE_HEADERS_EXIT } from './presence-dashboard.constant';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AdvancedFilterComponent } from '../advanced-filter/advanced-filter';
import { TimeIntervalFilter } from '../time-interval-filter/time-interval-filter';

@Component({
  selector: 'app-presence-dashboard',
  standalone: true,
  templateUrl: './presence-dashboard.html',
  styleUrls: ['./presence-dashboard.css'],
  imports: [AdvancedFilterComponent, ToolbarComponent, SummaryCardsComponent, PresenceTableComponent, AiSummaryModal, HttpClientModule, CommonModule, TimeIntervalFilter]
})
export class PresenceDashboardComponent implements OnInit, OnDestroy {
  private readonly soonMinutes = 5;
  private readonly destroy$ = new Subject<void>();
  private readonly pageable$ = new BehaviorSubject<PageableRequest>(new PageableRequest());
  private readonly startDate$ = new BehaviorSubject<string>(PRESENCE_DASHBOARD_CONSTANTS.startDate);
  private readonly endDate$ = new BehaviorSubject<string>(PRESENCE_DASHBOARD_CONSTANTS.endDate);
  private sortState: {
    entry: { column: string | null; direction: 'ASC' | 'DESC' | null };
    exit: { column: string | null; direction: 'ASC' | 'DESC' | null };
  } = {
      entry: { column: null, direction: null },
      exit: { column: null, direction: null }
    };
  private isLastPage = false;
  public loadingMore = false;
  public isLoading = false;
  public allTableHeaders: string[] = [];
  public selectedTableHeaders: string[] = [];
  public isTimeIntervalFilterVisible = false;

  @ViewChild('aiSummaryModal') aiSummaryModal!: AiSummaryModal;
  private locationId!: number;

  constructor(
    @Inject(API_SERVICE) private readonly apiService: ApiService,
    public presenceState: PresenceState,
    private readonly route: ActivatedRoute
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


  get filteredData(): any[] {
    return this.presences;
  }

  get filters(): GenericFilterRequest {
    let filters: GenericFilterRequest = new GenericFilterRequest();
    this.presenceState.filters.subscribe(f => filters = f).unsubscribe();
    return filters;
  }

  get headers(): string[] {
    let defaultHeaders = this.view === 'entry' ? TABLE_HEADERS_ENTRY : TABLE_HEADERS_EXIT;
    return this.selectedTableHeaders.length > 0 ? this.selectedTableHeaders : defaultHeaders;
  }

  private fetchPresences(view: 'entry' | 'exit', isFiltered: boolean, filters: GenericFilterRequest, startDate: string, endDate: string, pageable: PageableRequest) {
    this.presenceState.setLoading(true);

    const finalFilters = isFiltered ?
      filters.addFilter('presence.moduleSession.module.coBuildSpace.spaceId', 'eq', [this.locationId]) :
      new GenericFilterRequest()
        .addFilter('presence.reservationDate', 'between', [], startDate, endDate)
        .addFilter('presence.moduleSession.module.coBuildSpace.spaceId', 'eq', [this.locationId]);

    return view === 'entry' ?
      this.apiService.filterEntryPresences(finalFilters, pageable) :
      this.apiService.filterExitPresences(finalFilters, pageable);
  }

  ngOnInit(): void {
    this.presenceState.loading.pipe(takeUntil(this.destroy$)).subscribe(loading => {
      this.isLoading = loading;
    });
    // Handle location changes
    this.route.paramMap.pipe(
      map(params => params.get('locationId')),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(locationId => {
      if (locationId) {
        this.locationId = Number(locationId);
        this.resetData();
        this.presenceState.setView('entry');
        this.allTableHeaders = TABLE_HEADERS_ENTRY;
      }
    });

    // Handle data fetching
    combineLatest([
      this.presenceState.view,
      this.presenceState.isFiltered,
      this.presenceState.filters,
      this.startDate$,
      this.endDate$,
      this.pageable$
    ]).pipe(
      debounceTime(300),
      distinctUntilChanged((prev, curr) =>
        prev[0] === curr[0] &&
        prev[1] === curr[1] &&
        JSON.stringify(prev[2]) === JSON.stringify(curr[2]) &&
        prev[3] === curr[3] &&
        prev[4] === curr[4] &&
        JSON.stringify(prev[5]) === JSON.stringify(curr[5])
      ),
      switchMap(([view, isFiltered, filters, startDate, endDate, pageable]) =>
        this.fetchPresences(view, isFiltered, filters, startDate, endDate, pageable)
      ),
      catchError(() => {
        this.presenceState.setLoading(false);
        return of({
          success: false,
          message: 'An error occurred',
          data: {
            content: [],
            last: true,
            totalPages: 0,
            totalElements: 0,
            size: 0,
            number: 0,
            sort: null,
            first: true,
            numberOfElements: 0,
            empty: true,
            pageable: null
          }
        });
      }),
      takeUntil(this.destroy$)
    ).subscribe(response => {
      if (response.success) {
        this.presenceState.setPage(response.data);
        if (this.pageable$.value.page === 0) {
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
    this.sortState = {
      entry: { column: null, direction: null },
      exit: { column: null, direction: null }
    };
    const newPageable = new PageableRequest();
    this.pageable$.next(newPageable);
    this.isLastPage = false;
    this.presenceState.setFilters(new GenericFilterRequest());
    this.presenceState.setFiltered(false);
    this.startDate$.next(PRESENCE_DASHBOARD_CONSTANTS.startDate);
    this.endDate$.next(PRESENCE_DASHBOARD_CONSTANTS.endDate);
    this.selectedTableHeaders = [];
  }

  loadMoreData(): void {
    console.log('[loadMoreData] Called', { isLoading: this.isLoading, loadingMore: this.loadingMore });
    if (this.isLoading || this.loadingMore) {
      return;
    }
    this.presenceState.page.pipe(take(1)).subscribe(page => {
      console.log('[loadMoreData] Page state', { last: page?.last });
      if (page?.last) {
        return;
      }
      this.loadingMore = true;
      const currentPageable = this.pageable$.value;
      const newPageable = new PageableRequest();
      newPageable.page = currentPageable.page + 1;
      newPageable.size = currentPageable.size;
      newPageable.sort = currentPageable.sort;
      
      console.log('[loadMoreData] Emitting new pageable', newPageable);
      this.pageable$.next(newPageable);
    });
  }

  setView(view: 'entry' | 'exit'): void {
    this.presenceState.setView(view);
    this.allTableHeaders = this.view === 'entry' ? TABLE_HEADERS_ENTRY : TABLE_HEADERS_EXIT;
    // Reset pageable without sort when switching views
    const newPageable = new PageableRequest();
    newPageable.page = 0;
    newPageable.size = this.pageable$.value.size;
    this.pageable$.next(newPageable);
  }

  onModuleCardSelected(module: string): void {
    const request = new GenericFilterRequest()
      .addFilter('presence.moduleSession.module.title', 'like', [module])
      .addFilter('presence.reservationDate', 'between', [], PRESENCE_DASHBOARD_CONSTANTS.startDate, PRESENCE_DASHBOARD_CONSTANTS.endDate);
    this.onFilterChange(request);
  }

  onFilterChange(newFilters: GenericFilterRequest): void {
    this.presenceState.setFiltered(true);
    this.presenceState.setFilters(newFilters);
  }

  onSearchQueryChanged({ query, isServerSearch }: { query: string, isServerSearch: boolean }) {
    if (isServerSearch) {
      const currentFilters = this.filters;
      currentFilters.addFilter('presence.pupilName', 'like', [query]);
      this.onFilterChange(currentFilters);
    } else {
      // Client-side search
      const presences = this.presences.filter(p => p.presence.pupilName.toLowerCase().includes(query.toLowerCase()));
      this.presenceState.setPresences(presences);
    }
  }

  onColumnSelectionChange(selectedHeaders: string[]) {
    this.selectedTableHeaders = selectedHeaders;
  }

  onSortChange({ column, direction }: { column: string, direction: 'ASC' | 'DESC' }) {
    // Store sort state for current view
    this.sortState[this.view] = { column, direction };
    const newPageable = new PageableRequest();
    newPageable.page = 0;
    newPageable.size = this.pageable$.value.size;
    newPageable.addSort(column, direction);
    this.pageable$.next(newPageable);
  }

  onDateTimeChange({ start, end }: { start: Date, end: Date }): void {
    const pad = (n: number) => n.toString().padStart(2, '0');
    const formattedStart = `${start.getFullYear()}-${pad(start.getMonth() + 1)}-${pad(start.getDate())}T${pad(start.getHours())}:${pad(start.getMinutes())}:${pad(start.getSeconds())}`;
    const formattedEnd = `${end.getFullYear()}-${pad(end.getMonth() + 1)}-${pad(end.getDate())}T${pad(end.getHours())}:${pad(end.getMinutes())}:${pad(end.getSeconds())}`;

    this.startDate$.next(formattedStart);
    this.endDate$.next(formattedEnd);
  }

  onTimeIntervalFilterToggled(): void {
    this.isTimeIntervalFilterVisible = !this.isTimeIntervalFilterVisible;
  }
}
