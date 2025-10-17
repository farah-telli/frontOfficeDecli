import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoBuildSpaceFormComponent } from './co-build-space-form.component';

describe('CoBuildSpaceFormComponent', () => {
  let component: CoBuildSpaceFormComponent;
  let fixture: ComponentFixture<CoBuildSpaceFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoBuildSpaceFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoBuildSpaceFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
