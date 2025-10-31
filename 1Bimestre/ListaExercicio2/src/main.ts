import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ListaNumeros } from './app/listanumeros/listanumeros';
import { Listacompras } from './app/listacompras/listacompras';
import { ContadorNomes } from './app/contadornomes/contadornomes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaNumeros, Listacompras, ContadorNomes],
  template: `
    <app-listanumeros></app-listanumeros> <app-listacompras></app-listacompras>
    <app-contadornomes></app-contadornomes>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
