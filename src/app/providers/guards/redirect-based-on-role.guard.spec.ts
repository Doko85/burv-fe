import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { redirectBasedOnRoleGuard } from './redirect-based-on-role.guard';

describe('redirectBasedOnRoleGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => TestBed.runInInjectionContext(() => redirectBasedOnRoleGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
