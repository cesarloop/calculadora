import { Injectable, signal } from '@angular/core';

export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

@Injectable({
  providedIn: 'root',
})
export class CalculadoraService {
  readonly display = signal('0');
  readonly error = signal<string | null>(null);

  private previousValue: number | null = null;
  private operation: Operation | null = null;
  private awaitingNewOperand = false;

  inputDigit(digit: string): void {
    if (!/^\d$/.test(digit)) {
      throw new RangeError('El dígito debe estar entre 0 y 9.');
    }

    this.error.set(null);
    if (this.awaitingNewOperand) {
      this.display.set(digit);
      this.awaitingNewOperand = false;
      return;
    }

    this.display.update((value) => {
      if (value === '0') {
        return digit;
      }
      return value.length < 16 ? value + digit : value;
    });
  }

  inputDecimal(): void {
    this.error.set(null);
    if (this.awaitingNewOperand) {
      this.display.set('0.');
      this.awaitingNewOperand = false;
      return;
    }

    if (!this.display().includes('.')) {
      this.display.update((value) => value + '.');
    }
  }

  chooseOperation(operation: Operation): void {
    this.error.set(null);

    if (this.operation && this.previousValue !== null && !this.awaitingNewOperand) {
      if (!this.applyPendingOperation()) {
        return;
      }
    } else if (this.previousValue === null) {
      this.previousValue = Number(this.display());
    }

    this.operation = operation;
    this.awaitingNewOperand = true;
  }

  calculate(): void {
    if (this.operation === null || this.previousValue === null || this.awaitingNewOperand) {
      return;
    }

    if (this.applyPendingOperation()) {
      this.previousValue = null;
      this.operation = null;
      this.awaitingNewOperand = true;
    }
  }

  clear(): void {
    this.display.set('0');
    this.error.set(null);
    this.previousValue = null;
    this.operation = null;
    this.awaitingNewOperand = false;
  }

  private applyPendingOperation(): boolean {
    const currentValue = Number(this.display());
    const result = this.calculateResult(this.previousValue!, currentValue, this.operation!);

    if (result === null) {
      this.error.set('No se puede dividir entre cero.');
      this.previousValue = null;
      this.operation = null;
      this.awaitingNewOperand = true;
      return false;
    }

    if (!Number.isFinite(result)) {
      this.error.set('El resultado está fuera del rango permitido.');
      this.previousValue = null;
      this.operation = null;
      this.awaitingNewOperand = true;
      return false;
    }

    const roundedResult = Number(result.toPrecision(12));
    this.display.set(String(roundedResult));
    this.previousValue = roundedResult;
    this.awaitingNewOperand = true;
    return true;
  }

  private calculateResult(
    firstValue: number,
    secondValue: number,
    operation: Operation,
  ): number | null {
    switch (operation) {
      case 'add':
        return firstValue + secondValue;
      case 'subtract':
        return firstValue - secondValue;
      case 'multiply':
        return firstValue * secondValue;
      case 'divide':
        return secondValue === 0 ? null : firstValue / secondValue;
    }
  }
}
