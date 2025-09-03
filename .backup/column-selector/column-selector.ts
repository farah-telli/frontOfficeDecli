import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-column-selector',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './column-selector.html',
  styleUrls: ['./column-selector.css']
})
export class ColumnSelectorComponent implements OnInit {
  @Input() allHeaders: string[] = [];
  @Output() selectionChange = new EventEmitter<string[]>();

  form: FormGroup;
  isDropdownOpen = false;

  constructor(private readonly fb: FormBuilder) {
    this.form = this.fb.group({
      selectedHeaders: this.fb.array([])
    });
  }

  ngOnInit(): void {
    let initialHeaders = this.allHeaders;
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedHeaders = localStorage.getItem('selectedHeaders');
      initialHeaders = savedHeaders ? JSON.parse(savedHeaders) : this.allHeaders;
    }

    this.allHeaders.forEach(header => {
      const isSelected = initialHeaders.includes(header);
      (this.form.get('selectedHeaders') as FormArray).push(new FormControl(isSelected));
    });

    this.selectionChange.emit(this.getSelectedHeaders());

    this.form.valueChanges.subscribe(() => {
      const selectedHeaders = this.getSelectedHeaders();
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('selectedHeaders', JSON.stringify(selectedHeaders));
      }
      this.selectionChange.emit(selectedHeaders);
    });
  }

  getSelectedHeaders(): string[] {
    return this.form.value.selectedHeaders
      .map((selected: boolean, i: number) => selected ? this.allHeaders[i] : null)
      .filter((header: string | null) => header !== null);
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }
}
