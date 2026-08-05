import { Component, output, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar-component.html',
  styleUrls: ['./search-bar-component.css']
})
export class SearchBarComponent {

  searchTerm = signal<string>('');
  enviarTermo = output<string>();

  private searchSubscription = toObservable(this.searchTerm).pipe(
    debounceTime(500),
    distinctUntilChanged()
  ).subscribe((termoFinal) => {
    console.log(termoFinal)
    this.enviarTermo.emit(termoFinal);
  });

}