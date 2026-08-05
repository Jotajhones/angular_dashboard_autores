import { Component, input, output } from '@angular/core';
import { User } from '../../models/user-model';
import { FirstLetterPipe } from '../../pipe/first-letter-pipe';


@Component({
  selector: 'app-autor-card-component',
  imports: [FirstLetterPipe],
  templateUrl: './autor-card-component.html',
  styleUrl: './autor-card-component.css',
})
export class AutorCardComponent {

  autor = input.required<User>();

  autorId = output<number>();

  enviarID(){
    this.autorId.emit(this.autor().id);
  }
}
