import { TestBed } from '@angular/core/testing';

import { AttoHttpService } from './atto-http.service';

describe('AttoHttpService', () => {
  let service: AttoHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AttoHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
