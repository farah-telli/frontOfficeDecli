import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiSummaryModal } from './ai-summary-modal';

describe('AiSummaryModal', () => {
  let component: AiSummaryModal;
  let fixture: ComponentFixture<AiSummaryModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiSummaryModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiSummaryModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
