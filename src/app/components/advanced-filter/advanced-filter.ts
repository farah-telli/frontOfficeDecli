import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericFilterRequest, FilterCriteria } from '../../models/generic-filter-request';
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

  constructor(private readonly fb: FormBuilder) {
    this.filterForm = this.fb.group({
      root: this.createGroup(),
      sortBy: ['presence.reservationDate'],
      sortDirection: ['DESC']
    });
  }
  ngOnInit(): void {
    this.resetForm();
  }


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

    this.filtersApplied.emit(request);
    this.closeModal();
  }

  buildRequest(groupValue: any): GenericFilterRequest {
    const request = new GenericFilterRequest();
    const childrenRequests = groupValue.children.map((child: any) => {
      if (child.children) {
        return this.buildRequest(child);
      } else {
        const filter = new GenericFilterRequest();
        if (child.operator === 'between') {
          filter.addFilter(child.field, child.operator, [], child.from, child.to);
        } else if (child.operator !== 'null' && child.operator !== 'notnull') {
          filter.addFilter(child.field, child.operator, [child.value]);
        } else {
          filter.addFilter(child.field, child.operator);
        }
        return filter;
      }
    });

    if (groupValue.logicalOperator === 'and') {
      childrenRequests.forEach((r: GenericFilterRequest) => request.addAnd(r));
    } else {
      childrenRequests.forEach((r: GenericFilterRequest) => request.addOr(r));
    }

    if (groupValue.not) {
      const notRequest = new GenericFilterRequest();
      notRequest.setNot(request);
      return notRequest;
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
