import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoriquePenalisationComponent } from './historique-penalisation.component';

describe('HistoriquePenalisationComponent', () => {
  let component: HistoriquePenalisationComponent;
  let fixture: ComponentFixture<HistoriquePenalisationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoriquePenalisationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoriquePenalisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
