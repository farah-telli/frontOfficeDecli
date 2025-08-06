import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeIntervalFilter } from './time-interval-filter';

describe('TimeIntervalFilter', () => {
  let component: TimeIntervalFilter;
  let fixture: ComponentFixture<TimeIntervalFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeIntervalFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimeIntervalFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
