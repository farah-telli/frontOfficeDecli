import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoBuildSpaceListComponent } from './co-build-space-list.component';

describe('CoBuildSpaceListComponent', () => {
  let component: CoBuildSpaceListComponent;
  let fixture: ComponentFixture<CoBuildSpaceListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoBuildSpaceListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoBuildSpaceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
