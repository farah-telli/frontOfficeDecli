import { Component, EventEmitter, Input, OnInit, Output, OnDestroy, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject, Observable } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';
import { GenericFilterRequest } from '../../models/generic-filter-request';
import { AdvancedFilterComponent } from '../advanced-filter/advanced-filter';
import { PresenceState } from '../../services/presence-state';

@Component({
  selector: 'app-filter-controls',
  standalone: true,
  templateUrl: './filter-controls.html',
  styleUrls: ['./filter-controls.css'],
  imports: [CommonModule, ReactiveFormsModule, AdvancedFilterComponent]
})
export class FilterControlsComponent implements OnInit, OnDestroy {
  @Input() activeView: 'entry' | 'exit' = 'entry';
  @Output() viewChanged = new EventEmitter<'entry' | 'exit'>();
  @Output() filtersChanged = new EventEmitter<any>();
  @Output() searchQueryChanged = new EventEmitter<{ query: string, isServerSearch: boolean }>();
  clicked = false;
  @ViewChild(AdvancedFilterComponent) advancedFilterComponent!: AdvancedFilterComponent;

  filterForm: FormGroup;
  isDirty = false;
  isFiltered$: Observable<boolean>;
  isSearchVisible = false;
  private readonly destroy$ = new Subject<void>();

  /**
   * Initializes a new instance of the FilterControlsComponent.
   * - Sets up the form group with controls for date, time, location, and module.
   * - Defaults the date control to the current date.
   * 
   * @param fb - An instance of FormBuilder used to create the form group.
   */
  constructor(private readonly fb: FormBuilder, private readonly presenceState: PresenceState) {
    this.filterForm = this.fb.group({
      startDate: [''],
      endDate: [''],
      location: [''],
      module: [''],
      searchQuery: [''],
      isServerSearch: [false]
    });
    this.isFiltered$ = this.presenceState.isFiltered;
  }

  ngOnInit(): void {
    this.filterForm.valueChanges.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe((value) => {
      this.isDirty = true;
      this.searchQueryChanged.emit({ query: value.searchQuery, isServerSearch: value.isServerSearch });
    });
  }

  applyFilters(): void {
    const formValues = this.filterForm.value;
    const filterRequest = new GenericFilterRequest();

    let startDate = new Date().toISOString().slice(0, 19);
    let endDate = new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().slice(0, 19);

    if (formValues.startDate) {
      startDate = new Date(formValues.startDate).toISOString().slice(0, 19);
    }
    if (formValues.endDate) {
      endDate = new Date(formValues.endDate).toISOString().slice(0, 19);
    }

    filterRequest.addFilter('presence.reservationDate', 'between', [], startDate, endDate);

    if (formValues.location) {
      filterRequest.addFilter('presence.site.name', 'like', [formValues.location]);
    }

    if (formValues.module) {
      filterRequest.addFilter('presence.session.moduleName', 'like', [formValues.module]);
    }

    this.presenceState.setFiltered(true);
    console.log('Filter Request:', JSON.stringify(filterRequest, null, 2));
    this.filtersChanged.emit(filterRequest);
    this.isDirty = false;
  }

  /**
  * Switches the view between 'entry' and 'exit'.
  * Emits a viewChanged event if the active view is different from the requested view.
  * 
  * @param view - The target view to switch to, either 'entry' or 'exit'.
  */
  switchView(view: 'entry' | 'exit'): void {
    console.log(`Switching view to: ${view}`);
    if (this.activeView !== view) {
      this.viewChanged.emit(view);
    }
  }

  testbutton(): void {
    console.log('Test button clicked');
    // This is a placeholder for any test functionality you want to implement
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  changeView(view: 'entry' | 'exit') {
    this.viewChanged.emit(view);
  }

  resetFilters(): void {
    this.filterForm.reset({
      startDate: '',
      endDate: '',
      location: '',
      module: ''
    });
    this.presenceState.setFiltered(false);
    this.presenceState.setFilters(new GenericFilterRequest());
    this.isDirty = false;
  }

  cancelFilters(): void {
    this.filterForm.reset({
      startDate: '',
      endDate: '',
      location: '',
      module: ''
    });
    this.isDirty = false;
  }

  openAdvancedFilter(): void {
    console.log('Opening advanced filter modal');
    if (!this.advancedFilterComponent) {
      console.error('AdvancedFilterComponent is not initialized');
      return;
    }
    console.log('Opening advanced filter modal');
    this.advancedFilterComponent.openModal();
  }

  toggleSearch(): void {
    this.isSearchVisible = !this.isSearchVisible;
  }

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement).value;
    this.searchQueryChanged.emit({ query, isServerSearch: false });
  }

  refreshPage(): void {
    window.location.reload();
  }
}
