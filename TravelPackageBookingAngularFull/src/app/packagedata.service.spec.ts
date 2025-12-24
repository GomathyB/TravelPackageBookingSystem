import { TestBed } from '@angular/core/testing';

import { PackagedataService } from './packagedata.service';

describe('PackagedataService', () => {
  let service: PackagedataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackagedataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
