import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Post } from '../../models/post-model';
import { PostsService } from '../../services/posts-service';
import { of, pipe, switchMap } from 'rxjs';

@Component({
  selector: 'app-posts-list-component',
  imports: [],
  templateUrl: './posts-list-component.html',
  styleUrl: './posts-list-component.css',
})
export class PostsListComponent {

  postsService = inject(PostsService);

  userId = input<number>();

  posts = toSignal<Post[]>(
    toObservable(this.userId).pipe(
      switchMap((id) => {
        if (!id) {
          return of([]);
        }
        console.log(this, this.postsService.getPosts(id))
        return this.postsService.getPosts(id);
      })
    )
  );
}
