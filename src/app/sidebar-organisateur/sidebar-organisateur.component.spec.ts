import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarOrganisateurComponent } from './sidebar-organisateur.component';

describe('SidebarOrganisateurComponent', () => {
  let component: SidebarOrganisateurComponent;
  let fixture: ComponentFixture<SidebarOrganisateurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarOrganisateurComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarOrganisateurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
