import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio3',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './exercicio3.html',
  styleUrl: './exercicio3.css',
})
export class Exercicio3 {
  valor1: number | null = null;
  resultado: number | null = null;

  calcular() {
    let n1 = Number(this.valor1) || 0;
    this.resultado = n1 * 0.01 + n1;
  }
}
