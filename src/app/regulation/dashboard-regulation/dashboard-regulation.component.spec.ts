import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardRegulationComponent } from './dashboard-regulation.component';

describe('DashboardRegulationComponent', () => {
  let component: DashboardRegulationComponent;
  let fixture: ComponentFixture<DashboardRegulationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardRegulationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardRegulationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
