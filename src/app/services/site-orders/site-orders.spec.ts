import { TestBed } from '@angular/core/testing';

import { SiteOrders } from './site-orders';

describe('SiteOrders', () => {
  let service: SiteOrders;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SiteOrders);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
