import { TestBed } from '@angular/core/testing';

import { BaskedopnService } from './baskedopn.service';

describe('BaskedopnService', () => {
  let service: BaskedopnService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BaskedopnService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
