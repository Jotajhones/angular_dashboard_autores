import { Component, inject, signal, computed } from '@angular/core';
import { SearchBarComponent } from '../../shareds/search-bar-component/search-bar-component';
import { AutoresService } from '../../services/autores-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { User } from '../../models/user-model';
import { AutorCardComponent } from "../../shareds/autor-card-component/autor-card-component";
import { PostsListComponent } from "../../shareds/posts-list-component/posts-list-component";

@Component({
  selector: 'app-autores-dashboard-page',
  imports: [AutorCardComponent, PostsListComponent, SearchBarComponent],
  templateUrl: './autores-dashboard-page.html',
  styleUrl: './autores-dashboard-page.css',
})
export class AutoresDashboardPage {

  autoresService = inject(AutoresService);

  userId = signal<number>(0);
  searchTerm = signal<string>('');

  authors = toSignal(this.autoresService.getAutores(), { initialValue: [] as User[] });

  filteredAuthors = computed<User[]>(() => {

    const term = this.searchTerm().toLowerCase();
    const filtered_authors = this.authors();

    if (!term) {
      return filtered_authors;
    }

    return filtered_authors.filter(autor => autor.name.toLowerCase().includes(term));
  });

  getUserId(id: number): void {
    this.userId.set(id);
  }

  getSearch(value: string): void {
    this.searchTerm.set(value);
  }
}