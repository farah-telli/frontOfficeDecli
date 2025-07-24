import { TestBed } from '@angular/core/testing';

import { PresenceState } from './presence-state';

describe('PresenceState', () => {
  let service: PresenceState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PresenceState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
