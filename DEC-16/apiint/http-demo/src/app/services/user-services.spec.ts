import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { User, UserService } from './user-services';

describe('UserService', () => {
  let service: UserService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(UserService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('loads users from the JSON placeholder API', () => {
    const users: User[] = [{
      id: 1,
      name: 'Test User',
      email: 'test@example.com',
      phone: '1234567890',
      website: 'example.com'
    }];

    let result: User[] | undefined;
    service.getUsers().subscribe(data => result = data);

    const request = httpTesting.expectOne('https://jsonplaceholder.typicode.com/users');
    expect(request.request.method).toBe('GET');
    request.flush(users);

    expect(result).toEqual(users);
  });
});
