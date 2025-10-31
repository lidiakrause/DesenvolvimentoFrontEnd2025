import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio5',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './exercicio5.html',
  styleUrl: './exercicio5.css',
})
export class Exercicio5 {
  valor1: number | null = null;
  valor2: number | null = null;
  resultado: number | null = null;

  calcular() {
    let n1 = Number(this.valor1) || 0;
    let n2 = Number(this.valor2) || 0;
    this.resultado = Math.max(n1, n2);
  }
}
