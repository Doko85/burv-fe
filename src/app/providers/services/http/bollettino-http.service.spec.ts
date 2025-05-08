import { TestBed } from '@angular/core/testing';

import { BollettinoHttpService } from './bollettino-http.service';

describe('BollettinoHttpService', () => {
  let service: BollettinoHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BollettinoHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
