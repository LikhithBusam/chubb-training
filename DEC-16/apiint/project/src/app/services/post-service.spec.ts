import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { NewPost, Post, PostService } from './post-service';

describe('PostService', () => {
  let service: PostService;
  let httpTesting: HttpTestingController;
  const apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(PostService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('retrieves all posts', () => {
    const posts: Post[] = [{ id: 1, userId: 1, title: 'Title', body: 'Body' }];
    let result: Post[] | undefined;

    service.getPosts().subscribe(postsResult => result = postsResult);
    const request = httpTesting.expectOne(apiUrl);
    expect(request.request.method).toBe('GET');
    request.flush(posts);

    expect(result).toEqual(posts);
  });

  it('retrieves a post by ID', () => {
    let result: Post | undefined;

    service.getPostById(7).subscribe(post => result = post);
    const request = httpTesting.expectOne(`${apiUrl}/7`);
    expect(request.request.method).toBe('GET');
    request.flush({ id: 7, userId: 1, title: 'Title', body: 'Body' });

    expect(result?.id).toBe(7);
  });

  it('creates a post with its title and body', () => {
    const newPost: NewPost = { userId: 1, title: 'New title', body: 'New body' };
    let result: Post | undefined;

    service.createPost(newPost).subscribe(post => result = post);
    const request = httpTesting.expectOne(apiUrl);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(newPost);
    request.flush({ ...newPost, id: 101 });

    expect(result?.id).toBe(101);
  });

  it('updates and deletes a post', () => {
    const post: Post = { id: 3, userId: 1, title: 'Updated', body: 'Updated body' };
    service.updatePost(post.id, post).subscribe();
    const updateRequest = httpTesting.expectOne(`${apiUrl}/3`);
    expect(updateRequest.request.method).toBe('PUT');
    updateRequest.flush(post);

    service.deletePost(post.id).subscribe();
    const deleteRequest = httpTesting.expectOne(`${apiUrl}/3`);
    expect(deleteRequest.request.method).toBe('DELETE');
    deleteRequest.flush(null);
  });
});
