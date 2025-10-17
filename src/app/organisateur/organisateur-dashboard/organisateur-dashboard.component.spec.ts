import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganisateurDashboardComponent } from './organisateur-dashboard.component';

describe('OrganisateurDashboardComponent', () => {
  let component: OrganisateurDashboardComponent;
  let fixture: ComponentFixture<OrganisateurDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisateurDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrganisateurDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
