import { Component, EventEmitter, Input, OnInit, Output, OnDestroy, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';
import { AdvancedFilterComponent } from '../advanced-filter/advanced-filter';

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
  clicked = false;
  @ViewChild(AdvancedFilterComponent) advancedFilterComponent!: AdvancedFilterComponent;

  filterForm: FormGroup;
  private destroy$ = new Subject<void>();

  /**
   * Initializes a new instance of the FilterControlsComponent.
   * - Sets up the form group with controls for date, time, location, and module.
   * - Defaults the date control to the current date.
   * 
   * @param fb - An instance of FormBuilder used to create the form group.
   */
  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      startDate: [new Date().toISOString().slice(0, 10)], // Default to today
      endDate: [new Date().toISOString().slice(0, 10)], // Default to today
      location: [''],
      module: ['']
    });
  }

  ngOnInit(): void {
    console.log('FilterControlsComponent initialized with activeView:', this.activeView);
    this.filterForm.valueChanges.pipe(
      debounceTime(400),
      takeUntil(this.destroy$)
    ).subscribe(values => {
      this.filtersChanged.emit(values);
    });

    this.filtersChanged.emit(this.filterForm.value);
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

  openAdvancedFilter(): void {
    console.log('Opening advanced filter modal');
    if (!this.advancedFilterComponent) {
      console.error('AdvancedFilterComponent is not initialized');
      return;
    }
    console.log('Opening advanced filter modal');
    this.advancedFilterComponent.openModal();
  }
}
