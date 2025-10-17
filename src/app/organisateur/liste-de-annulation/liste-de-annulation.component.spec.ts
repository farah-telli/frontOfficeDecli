import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDeAnnulationComponent } from './liste-de-annulation.component';

describe('ListeDeAnnulationComponent', () => {
  let component: ListeDeAnnulationComponent;
  let fixture: ComponentFixture<ListeDeAnnulationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDeAnnulationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDeAnnulationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
