import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";
import { Post } from "../models/post-model";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class PostsService {

    http = inject(HttpClient);
    url = environment.API_URL + 'posts/'

    getPosts(id: number): Observable<Post[]> {
        return this.http.get<Post[]>(this.url + id + '/comments');
    }
}