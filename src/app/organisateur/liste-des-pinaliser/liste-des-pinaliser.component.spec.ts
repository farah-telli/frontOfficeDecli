import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDesPinaliserComponent } from './liste-des-pinaliser.component';

describe('ListeDesPinaliserComponent', () => {
  let component: ListeDesPinaliserComponent;
  let fixture: ComponentFixture<ListeDesPinaliserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDesPinaliserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDesPinaliserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
