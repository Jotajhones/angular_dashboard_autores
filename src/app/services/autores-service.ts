import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { User } from "../models/user-model";
import { environment } from "../../environments/environment.development";

@Injectable({
    providedIn: 'root'
})
export class AutoresService {

    http = inject(HttpClient);
    url: string = environment.API_URL + 'users';

    getAutores(): Observable<User[]> {
        return this.http.get<User[]>(this.url);
    }
}