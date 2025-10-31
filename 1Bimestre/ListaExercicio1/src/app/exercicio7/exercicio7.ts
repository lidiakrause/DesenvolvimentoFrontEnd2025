import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio7',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './exercicio7.html',
  styleUrl: './exercicio7.css',
})
export class Exercicio7 {
  valor1: number | null = null;
  resultado: string | null = null;

  calcular() {
    const n1 = Number(this.valor1) || 0;
    
    if (n1 % 2 !== 0) {
      this.resultado = `${n1} é ímpar`;
    } else {
      this.resultado = `${n1} é par`;
    }
  }
}
