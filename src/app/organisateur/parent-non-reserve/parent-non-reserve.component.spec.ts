import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentNonReserveComponent } from './parent-non-reserve.component';

describe('ParentNonReserveComponent', () => {
  let component: ParentNonReserveComponent;
  let fixture: ComponentFixture<ParentNonReserveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentNonReserveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParentNonReserveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
