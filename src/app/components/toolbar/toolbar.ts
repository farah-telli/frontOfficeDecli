import { Component, EventEmitter, Input, OnInit, Output, OnDestroy, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject, Observable } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';
import { AdvancedFilterComponent } from '../advanced-filter/advanced-filter';
import { PresenceState } from '../../services/presence-state';
import { ColumnSelectorComponent } from '../column-selector/column-selector';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  templateUrl: './toolbar.html',
  styleUrls: ['./toolbar.css'],
  imports: [CommonModule, ReactiveFormsModule, AdvancedFilterComponent, ColumnSelectorComponent]
})
export class ToolbarComponent implements OnInit, OnDestroy {
  @Input() activeView: 'entry' | 'exit' = 'entry';
  @Input() allHeaders: string[] = [];
  @Output() viewChanged = new EventEmitter<'entry' | 'exit'>();
  @Output() filtersChanged = new EventEmitter<any>();
  @Output() searchQueryChanged = new EventEmitter<{ query: string, isServerSearch: boolean }>();
  @Output() selectionChange = new EventEmitter<string[]>();
  @Output() timeIntervalFilterToggled = new EventEmitter<void>();

  @ViewChild(AdvancedFilterComponent) advancedFilterComponent!: AdvancedFilterComponent;

  filterForm: FormGroup;
  isFiltered$: Observable<boolean>;
  isSearchVisible = false;
  private readonly destroy$ = new Subject<void>();

  constructor(private readonly fb: FormBuilder, private readonly presenceState: PresenceState) {
    this.filterForm = this.fb.group({
      searchQuery: [''],
      isServerSearch: [false]
    });
    this.isFiltered$ = this.presenceState.isFiltered;
  }

  ngOnInit(): void {
    this.filterForm.get('searchQuery')?.valueChanges.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe((query) => {
      this.searchQueryChanged.emit({ query, isServerSearch: this.filterForm.get('isServerSearch')?.value });
    });
  }

  switchView(view: 'entry' | 'exit'): void {
    if (this.activeView !== view) {
      console.log(`Switching view from ${this.activeView} to ${view}`);
      this.viewChanged.emit(view);
    }
  }

  openAdvancedFilter(): void {
    if (!this.advancedFilterComponent) {
      console.error('AdvancedFilterComponent is not initialized');
      return;
    }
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

  toggleTimeIntervalFilter(): void {
    this.timeIntervalFilterToggled.emit();
  }

  onColumnSelectionChange(selectedHeaders: string[]): void {
    this.selectionChange.emit(selectedHeaders);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
