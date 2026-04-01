import { TestBed } from '@angular/core/testing';
import { MockAuthService } from './mock-auth.service';

describe('MockAuthService', () => {
  let service: MockAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MockAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return mock token', () => {
    expect(service.getToken()).toBe('mock-jwt-token-abcd-1234');
  });

  it('should return mock user info', (done) => {
    service.getUserInfo().subscribe(user => {
      expect(user?.name).toBe('John Dev');
      expect(user?.email).toBe('john.dev@polux.ai');
      done();
    });
  });

  it('should always be authenticated', () => {
    expect(service.isAuthenticated()).toBe(true);
  });
});
