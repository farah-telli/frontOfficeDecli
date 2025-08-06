import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TIME_INTERVAL_FILTER_FORM_GROUP } from './time-interval-filter-constant';

@Component({
  selector: 'app-time-interval-filter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './time-interval-filter.html',
  styleUrls: ['./time-interval-filter.css']
})
export class TimeIntervalFilter {
  @Output() dateTimeChange = new EventEmitter<{ start: Date, end: Date }>();
  
  filterForm: FormGroup;

  constructor(private readonly fb: FormBuilder) {
    this.filterForm = this.fb.group(TIME_INTERVAL_FILTER_FORM_GROUP);

    this.filterForm.valueChanges.subscribe(() => {
      this.emitDateTime();
    });
  }

  emitDateTime() {
    const { date, startTime, interval } = this.filterForm.value;
    const [hours, minutes] = startTime.split(':');
    
    const startDate = new Date(date);
    startDate.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);

    const endDate = new Date(startDate.getTime() + interval * 60000);

    this.dateTimeChange.emit({ start: startDate, end: endDate });
  }

  nextInterval() {
    const { startTime, interval } = this.filterForm.value;
    const [hours, minutes] = startTime.split(':');
    
    const newDate = new Date();
    newDate.setHours(parseInt(hours, 10), parseInt(minutes, 10) + interval, 0, 0);

    const newStartTime = `${newDate.getHours().toString().padStart(2, '0')}:${newDate.getMinutes().toString().padStart(2, '0')}`;
    this.filterForm.get('startTime')?.setValue(newStartTime);
  }

  previousInterval() {
    const { startTime, interval } = this.filterForm.value;
    const [hours, minutes] = startTime.split(':');
    
    const newDate = new Date();
    newDate.setHours(parseInt(hours, 10), parseInt(minutes, 10) - interval, 0, 0);

    const newStartTime = `${newDate.getHours().toString().padStart(2, '0')}:${newDate.getMinutes().toString().padStart(2, '0')}`;
    this.filterForm.get('startTime')?.setValue(newStartTime);
  }
}
