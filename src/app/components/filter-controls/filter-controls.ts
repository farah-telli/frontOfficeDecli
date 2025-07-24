import { Component, EventEmitter, Input, OnInit, Output, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-filter-controls',
  standalone: true,
  templateUrl: './filter-controls.html',
  styleUrls: ['./filter-controls.css'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class FilterControlsComponent implements OnInit, OnDestroy {
  @Input() activeView: 'entry' | 'exit' = 'entry';
  @Output() viewChanged = new EventEmitter<'entry' | 'exit'>();
  @Output() filtersChanged = new EventEmitter<any>();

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
      date: [new Date().toISOString().slice(0, 10)], // Default to today
      time: [''],
      location: [''],
      module: ['']
    });
  }

  ngOnInit(): void {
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
    if (this.activeView !== view) {
      this.viewChanged.emit(view);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  changeView(view: 'entry' | 'exit') {
    this.viewChanged.emit(view);
  }
}
