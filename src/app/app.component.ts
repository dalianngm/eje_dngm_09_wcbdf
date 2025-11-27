import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

//ts - Java Script Orientado a objetos

export class AppComponent {
  title = 'Hola mundo';
  developer = 'Dalia Naomi García Macías';
  description = 'Es la primera aplicación que desarrollo en Angular';
  //Aqui van los metodos necesarios
}
