import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericFilterRequest, FilterCriteria } from '../../models/presence';
import { filterableFields, operators } from './advanced-filter.constant';

@Component({
  selector: 'app-advanced-filter',
  standalone: true,
  templateUrl: './advanced-filter.html',
  styleUrls: ['./advanced-filter.css'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class AdvancedFilterComponent implements OnInit {
  @Output() filtersApplied = new EventEmitter<GenericFilterRequest>();
  filterForm: FormGroup;
  showModal = false;

  filterableFields = filterableFields;
  operators = operators;

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      root: this.createGroup(),
      sortBy: ['presence.reservationDate'],
      sortDirection: ['DESC']
    });
  }

  ngOnInit(): void { }

  resetForm(): void {
    this.filterForm.setControl('root', this.createGroup());
  }

  createGroup(): FormGroup {
    return this.fb.group({
      logicalOperator: ['and'],
      not: [false],
      children: this.fb.array([this.createFilter()])
    });
  }

  createFilter(): FormGroup {
    return this.fb.group({
      field: ['', Validators.required],
      operator: ['eq', Validators.required],
      value: [''],
      from: [''],
      to: ['']
    });
  }

  getRoot(): FormGroup {
    return this.filterForm.get('root') as FormGroup;
  }

  getChildren(group: AbstractControl): FormArray {
    return (group as FormGroup).get('children') as FormArray;
  }

  isGroup(control: AbstractControl): boolean {
    return (control as FormGroup).controls['children'] instanceof FormArray;
  }

  addGroup(parentGroup: AbstractControl): void {
    this.getChildren(parentGroup).push(this.createGroup());
  }

  addFilter(parentGroup: AbstractControl): void {
    this.getChildren(parentGroup).push(this.createFilter());
  }

  removeControl(parentGroup: AbstractControl, index: number): void {
    this.getChildren(parentGroup).removeAt(index);
  }

  applyFilters(): void {
    if (this.filterForm.invalid) {
      return;
    }

    const formValue = this.filterForm.value;
    const request = this.buildRequest(formValue.root);
    request.sortBy = formValue.sortBy;
    request.sortDirection = formValue.sortDirection;

    this.filtersApplied.emit(request);
    this.closeModal();
  }

  buildRequest(groupValue: any): GenericFilterRequest {
    const request: GenericFilterRequest = {};
    const childrenRequests = groupValue.children.map((child: any) => {
      if (child.children) {
        return this.buildRequest(child);
      } else {
        const criteria: FilterCriteria = { operator: child.operator };
        if (child.operator === 'between') {
          criteria.from = child.from;
          criteria.to = child.to;
        } else if (child.operator !== 'null' && child.operator !== 'notnull') {
          criteria.values = [child.value];
        }
        return { filters: { [child.field]: criteria } };
      }
    });

    if (groupValue.logicalOperator === 'and') {
      request.and = childrenRequests;
    } else {
      request.or = childrenRequests;
    }

    if (groupValue.not) {
      return { not: request };
    }

    return request;
  }

  openModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }
}
