import { Component } from '@angular/core';
import { Conta } from './conta/conta';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Conta],
  templateUrl: './app.html',
})
export class App {}