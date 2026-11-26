import { TestBed } from '@angular/core/testing';
import { VisitTracker } from './visit-tracker';

describe('VisitTracker', () => {
  let service: VisitTracker;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VisitTracker);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
