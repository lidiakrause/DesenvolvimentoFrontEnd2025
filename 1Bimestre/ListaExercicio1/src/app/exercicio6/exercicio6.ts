import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio6',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './exercicio6.html',
  styleUrl: './exercicio6.css',
})
export class Exercicio6 {
  valor1: number | null = null;
  valor2: number | null = null;
  valor3: number | null = null;
  valor4: number | null = null;
  resultado: number | null = null;

  calcular() {
    let n1 = Number(this.valor1) || 0;
    let n2 = Number(this.valor2) || 0;
    let n3 = Number(this.valor3) || 0;
    let n4 = Number(this.valor4) || 0;
    this.resultado = Math.min(n1, n2, n3, n4);
  }
}

