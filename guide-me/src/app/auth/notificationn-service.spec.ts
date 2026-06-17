import { TestBed } from '@angular/core/testing';

import { NotificationnService } from './notificationn-service';

describe('NotificationnService', () => {
  let service: NotificationnService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationnService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
