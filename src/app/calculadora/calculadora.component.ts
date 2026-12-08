import { Component } from '@angular/core';
import { CalculadoraService, Operation } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  styleUrl: './calculadora.component.css',
  templateUrl: './calculadora.component.html',
})
export class CalculadoraComponent {
  constructor(protected readonly calculadora: CalculadoraService) {}

  inputDigit(digit: string): void {
    this.calculadora.inputDigit(digit);
  }

  chooseOperation(operation: Operation): void {
    this.calculadora.chooseOperation(operation);
  }
}
