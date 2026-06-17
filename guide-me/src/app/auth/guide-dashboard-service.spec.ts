import { TestBed } from '@angular/core/testing';

import { GuideDashboardService } from './guide-dashboard-service';

describe('GuideDashboardService', () => {
  let service: GuideDashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GuideDashboardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
