import { inject, Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";
import { HttpClient } from "@angular/common/http";
import { User } from "../models/user-model";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class SearchService {

    http = inject(HttpClient);
    url = environment.API_URL + 'users?q=';

    getSearch(termo: string): Observable<User[]> {
        return this.http.get<User[]>(this.url + termo);
    }
}
