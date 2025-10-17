import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamRegulationComponent } from './team-regulation.component';

describe('TeamRegulationComponent', () => {
  let component: TeamRegulationComponent;
  let fixture: ComponentFixture<TeamRegulationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamRegulationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamRegulationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
