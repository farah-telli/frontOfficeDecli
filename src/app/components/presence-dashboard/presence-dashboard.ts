import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { SiteEntryPresence, SiteExitPresence, GenericFilterRequest, FilterCriteria } from '../../models/presence';
import { Subject, BehaviorSubject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, tap, catchError, scan, startWith } from 'rxjs/operators';
import { FilterControlsComponent } from '../filter-controls/filter-controls';
import { SummaryCardsComponent } from '../summary-cards/summary-cards';
import { PresenceTableComponent } from '../presence-table/presence-table';
import { AiSummaryModal } from '../ai-summary-modal/ai-summary-modal';

import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-presence-dashboard',
  standalone: true,
  templateUrl: './presence-dashboard.html',
  styleUrls: ['./presence-dashboard.css'],
  imports: [FilterControlsComponent, SummaryCardsComponent, PresenceTableComponent, AiSummaryModal, HttpClientModule, CommonModule]
})
export class PresenceDashboardComponent implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();
  private filters$ = new BehaviorSubject<GenericFilterRequest>({});
  private view$ = new BehaviorSubject<'entry' | 'exit'>('entry');
  private page$ = new BehaviorSubject<number>(0);

  presences: (SiteEntryPresence | SiteExitPresence)[] = [];
  filteredData: any[] = [];
  filters: any = {};
  @ViewChild('aiSummaryModal') aiSummaryModal!: AiSummaryModal;
  openSummaryModal() {
    console.log('[AI Modal] openSummaryModal called.');
    this.filteredData = this.presences;
    this.filters = this.filters$.value;
    if (this.aiSummaryModal) {
      this.aiSummaryModal.currentFilteredData = this.filteredData;
      this.aiSummaryModal.filters = this.filters;
      this.aiSummaryModal.openModal();
    }
  }
  view: 'entry' | 'exit' = 'entry';
  headers: string[] = [];
  isLoading = false;
  isLastPage = false;

  constructor(private apiService: ApiService) {
  }

  ngOnInit(): void {
    this.setView('entry');

    this.view$.pipe(
      tap(() => this.resetData()),
      switchMap(view =>
        this.page$.pipe(
          switchMap(page => {
            this.isLoading = true;
            const filterRequest = this.filters$.value;
            if (view === 'entry') {
              return this.apiService.filterEntryPresences(filterRequest, page, 20);
            } else {
              return this.apiService.filterExitPresences(filterRequest, page, 20);
            }
          }),
          catchError(() => {
            this.isLoading = false;
            return of({ content: [], last: true });
          })
        )
      ),
    ).subscribe(response => {
      this.presences = this.page$.value === 0 ? response.content : [...this.presences, ...response.content];
      this.isLastPage = response.last;
      this.isLoading = false;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private resetData(): void {
    this.presences = [];
    this.page$.next(0);
  }

  loadMoreData(): void {
    if (this.isLoading || this.isLastPage) return;
    this.page$.next(this.page$.value + 1);
  }

  setView(view: 'entry' | 'exit'): void {
    this.view = view;
    this.headers = view === 'entry'
      ? ['Child Name', 'Parent Name', 'Module', 'Location', 'Entry Time', 'Status']
      : ['Child Name', 'Pickup Person', 'Module', 'Location', 'Exit Time', 'ID Verified'];
    this.view$.next(view);
  }

  onFilterChange(newFilters: any): void {
    const request: GenericFilterRequest = { filters: {} };
    if (!request.filters) {
      request.filters = {};
    }
    if (newFilters.date) {
      request.filters['presence.dateTime'] = {
        operator: 'between',
        from: `${newFilters.date}T00:00:00`,
        to: `${newFilters.date}T23:59:59`
      };
    }
    if (newFilters.location) {
      request.filters['presence.site.name'] = { operator: 'like', values: [newFilters.location] };
    }
    if (newFilters.module) {
      request.filters['presence.session.module.title'] = { operator: 'like', values: [newFilters.module] };
    }
    this.filters$.next(request);
  }

  get entryPresences(): SiteEntryPresence[] {
    return this.presences as SiteEntryPresence[];
  }
}
