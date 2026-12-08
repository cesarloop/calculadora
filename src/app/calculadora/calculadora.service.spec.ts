import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let calculadora: CalculadoraService;

  beforeEach(() => {
    calculadora = new CalculadoraService();
  });

  it('calculates the four basic operations', () => {
    calculadora.inputDigit('8');
    calculadora.chooseOperation('add');
    calculadora.inputDigit('4');
    calculadora.calculate();
    expect(calculadora.display()).toBe('12');

    calculadora.chooseOperation('subtract');
    calculadora.inputDigit('3');
    calculadora.calculate();
    expect(calculadora.display()).toBe('9');

    calculadora.chooseOperation('multiply');
    calculadora.inputDigit('2');
    calculadora.calculate();
    expect(calculadora.display()).toBe('18');

    calculadora.chooseOperation('divide');
    calculadora.inputDigit('6');
    calculadora.calculate();
    expect(calculadora.display()).toBe('3');
  });

  it('reports division by zero and allows recovery', () => {
    calculadora.inputDigit('9');
    calculadora.chooseOperation('divide');
    calculadora.inputDigit('0');
    calculadora.calculate();

    expect(calculadora.error()).toBe('No se puede dividir entre cero.');

    calculadora.inputDigit('5');
    expect(calculadora.error()).toBeNull();
    expect(calculadora.display()).toBe('5');
  });

  it('clears the display and any pending operation', () => {
    calculadora.inputDigit('7');
    calculadora.chooseOperation('add');
    calculadora.clear();
    calculadora.inputDigit('2');
    calculadora.calculate();

    expect(calculadora.display()).toBe('2');
  });
});
