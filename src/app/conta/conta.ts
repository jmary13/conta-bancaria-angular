import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './conta.html',
  styleUrls: ['./conta.css']  // 👈 FALTAVA ISSO
})
export class Conta {
  saldo: number = 0;

  extrato: { tipo: string; valor: number; data: Date }[] = [];

  depositar(valor: string) {
    const numero = Number(valor);

    if (numero > 0) {
      this.saldo += numero;

      this.extrato.unshift({
        tipo: 'Depósito',
        valor: numero,
        data: new Date()
      });
    }
  }

  sacar(valor: string) {
    const numero = Number(valor);

    if (numero > 0 && this.saldo >= numero) {
      this.saldo -= numero;

      this.extrato.unshift({
        tipo: 'Saque',
        valor: numero,
        data: new Date()
      });
    } else {
      alert('Saldo insuficiente!');
    }
  }
}