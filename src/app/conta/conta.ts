import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './conta.html',
})
export class Conta {
  saldo: number = 0;

  extrato: { tipo: string; valor: number; data: Date }[] = [];

  depositar(valor: string) {
    const numero = Number(valor);

    if (numero > 0) {
      this.saldo += numero;

      this.extrato.push({
        tipo: 'Depósito',
        valor: numero,
        data: new Date()
      });
    }
  }

  sacar(valor: string) {
    const numero = Number(valor);

    if (this.saldo >= numero && numero > 0) {
      this.saldo -= numero;

      this.extrato.push({
        tipo: 'Saque',
        valor: numero,
        data: new Date()
      });
    } else {
      alert('Saldo insuficiente!');
    }
  }
}