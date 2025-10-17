import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardinstructeurComponent } from './dashboardinstructeur.component';

describe('DashboardinstructeurComponent', () => {
  let component: DashboardinstructeurComponent;
  let fixture: ComponentFixture<DashboardinstructeurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardinstructeurComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardinstructeurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
