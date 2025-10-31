import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercicio4',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './exercicio4.html',
  styleUrl: './exercicio4.css',
})
export class Exercicio4 {
  valor1: number | null = null;
  valor2: number | null = null;
  valor3: number | null = null;
  ma: number | null = null;
  mp: number | null = null;
  sm: number | null = null;
  mm: number | null = null;

  calcular() {
   const n1 = Number(this.valor1) || 0;
   const n2 = Number(this.valor2) || 0;
   const n3 = Number(this.valor3) || 0;

    this.ma = n1 + n2 + n3 / 3;
    this.mp = n1 + 3 + n2 + 2 * (n3 * 5) / 10;
    this.sm = this.ma + this.mp;
    this.mm = this.ma + this.mp / 2; 
  }
}
