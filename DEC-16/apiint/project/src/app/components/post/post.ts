import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewPost, Post, PostService } from '../../services/post-service';

@Component({
  selector: 'app-post',
  imports: [FormsModule],
  templateUrl: './post.html'
})
export class PostComponent {
  private readonly postService = inject(PostService);

  readonly posts = signal<Post[]>([]);
  readonly selectedPost = signal<Post | null>(null);
  readonly message = signal('');

  postId = 1;
  title = '';
  body = '';
  editingPostId: number | null = null;

  loadPosts(): void {
    this.postService.getPosts().subscribe({
      next: posts => {
        this.posts.set(posts);
        this.message.set('Posts loaded');
      },
      error: () => this.message.set('Unable to load posts')
    });
  }

  getPost(): void {
    if (!Number.isInteger(this.postId) || this.postId < 1) {
      this.selectedPost.set(null);
      this.message.set('Enter a valid post ID.');
      return;
    }

    this.postService.getPostById(this.postId).subscribe({
      next: post => {
        if (!post || post.id !== this.postId) {
          this.selectedPost.set(null);
          this.message.set('Post ID not found.');
          return;
        }

        this.selectedPost.set(post);
        this.message.set(`Post found: ${post.title}`);
      },
      error: error => {
        this.selectedPost.set(null);
        this.message.set(error.status === 404 ? 'Post ID not found.' : 'Unable to retrieve post');
      }
    });
  }

  savePost(): void {
    const post: NewPost = {
      userId: 1,
      title: this.title.trim(),
      body: this.body.trim()
    };

    if (!post.title || !post.body) {
      this.message.set('Title and body are required.');
      return;
    }

    if (this.editingPostId === null) {
      this.postService.createPost(post).subscribe({
        next: createdPost => {
          this.posts.update(posts => [...posts, createdPost]);
          this.clearForm();
          this.message.set('Post created successfully');
        },
        error: () => this.message.set('Unable to create post')
      });
      return;
    }

    const updatedPost: Post = {
      id: this.editingPostId,
      ...post
    };

    this.postService.updatePost(this.editingPostId, updatedPost).subscribe({
      next: savedPost => {
        this.posts.update(posts =>
          posts.map(existingPost => existingPost.id === savedPost.id ? savedPost : existingPost)
        );
        this.clearForm();
        this.message.set('Post updated successfully');
      },
      error: () => this.message.set('Unable to update post')
    });
  }

  editPost(post: Post): void {
    this.editingPostId = post.id;
    this.title = post.title;
    this.body = post.body;
  }

  cancelEdit(): void {
    this.clearForm();
  }

  deletePost(id: number): void {
    this.postService.deletePost(id).subscribe({
      next: () => {
        this.posts.update(posts => posts.filter(post => post.id !== id));
        if (this.selectedPost()?.id === id) {
          this.selectedPost.set(null);
        }
        this.message.set('Post deleted successfully');
      },
      error: () => this.message.set('Unable to delete post')
    });
  }

  private clearForm(): void {
    this.editingPostId = null;
    this.title = '';
    this.body = '';
  }
}
