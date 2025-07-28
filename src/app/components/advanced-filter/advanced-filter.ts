import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericFilterRequest, FilterCriteria } from '../../models/presence';

@Component({
  selector: 'app-advanced-filter',
  standalone: true,
  templateUrl: './advanced-filter.html',
  styleUrls: ['./advanced-filter.css'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class AdvancedFilterComponent {
  @Output() filtersApplied = new EventEmitter<GenericFilterRequest>();
  filterForm: FormGroup;
  showModal = false;

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      logicalOperator: ['and'],
      filters: this.fb.array([])
    });
  }

  get filters(): FormArray {
    return this.filterForm.get('filters') as FormArray;
  }

  addFilter(): void {
    this.filters.push(this.fb.group({
      field: [''],
      operator: ['eq'],
      value: ['']
    }));
  }

  removeFilter(index: number): void {
    this.filters.removeAt(index);
  }

  applyFilters(): void {
    const formValue = this.filterForm.value;
    const request: GenericFilterRequest = { filters: {} };

    if (formValue.logicalOperator === 'and') {
      request.and = formValue.filters.map((filter: any) => {
        const criteria: FilterCriteria = {
          operator: filter.operator,
          values: [filter.value]
        };
        return { filters: { [filter.field]: criteria } };
      });
    } else if (formValue.logicalOperator === 'or') {
      request.or = formValue.filters.map((filter: any) => {
        const criteria: FilterCriteria = {
          operator: filter.operator,
          values: [filter.value]
        };
        return { filters: { [filter.field]: criteria } };
      });
    }

    this.filtersApplied.emit(request);
    this.closeModal();
  }

  openModal(): void {
    console.log('Opening modal');
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }
}
