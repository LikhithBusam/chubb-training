import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostComponent } from './post';

describe('PostComponent', () => {
  let fixture: ComponentFixture<PostComponent>;
  let component: PostComponent;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PostComponent);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('does not request a post when the ID is invalid', () => {
    component.postId = 0;

    component.getPost();

    expect(component.message()).toBe('Enter a valid post ID.');
    httpTesting.expectNone('https://jsonplaceholder.typicode.com/posts/0');
  });

  it('reports an unknown post ID when the API returns an empty object', () => {
    component.postId = 999;

    component.getPost();
    httpTesting.expectOne('https://jsonplaceholder.typicode.com/posts/999').flush({});

    expect(component.selectedPost()).toBeNull();
    expect(component.message()).toBe('Post ID not found.');
  });
});
