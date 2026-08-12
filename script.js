class Calculator {
  constructor(previousOperandTextElement, currentOperandTextElement) {
    this.previousOperandTextElement = previousOperandTextElement;
    this.currentOperandTextElement = currentOperandTextElement;
    this.clear();
  }

  clear() {
    this.currentOperand = '0';
    this.previousOperand = '';
    this.operation = undefined;
    this.updateDisplay();
  }

  delete() {
    if (this.currentOperand === '0') return;
    if (this.currentOperand.length === 1) {
      this.currentOperand = '0';
    } else {
      this.currentOperand = this.currentOperand.slice(0, -1);
    }
    this.updateDisplay();
  }

  appendNumber(number) {
    if (number === '.' && this.currentOperand.includes('.')) return;
    
    if (this.currentOperand === '0' && number !== '.') {
      this.currentOperand = number.toString();
    } else {
      this.currentOperand += number.toString();
    }
    this.updateDisplay();
  }

  chooseOperation(operation) {
    if (this.currentOperand === '') return;
    if (this.previousOperand !== '') {
      this.compute();
    }

    this.operation = operation;
    this.previousOperand = this.currentOperand;
    this.currentOperand = '0';
    this.updateDisplay();
  }

  compute() {
    let computation;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (this.operation) {
      case '+':
        computation = prev + current;
        break;
      case '−':
      case '-':
        computation = prev - current;
        break;
      case '×':
      case '*':
        computation = prev * current;
        break;
      case '÷':
      case '/':
        if (current === 0) {
          alert("Cannot divide by zero!");
          this.clear();
          return;
        }
        computation = prev / current;
        break;
      default:
        return;
    }

    this.currentOperand = Math.round(computation * 1e10) / 1e10;
    this.operation = undefined;
    this.previousOperand = '';
    this.updateDisplay();
  }

  updateDisplay() {
    this.currentOperandTextElement.innerText = this.currentOperand;
    if (this.operation != null) {
      this.previousOperandTextElement.innerText = `${this.previousOperand} ${this.operation}`;
    } else {
      this.previousOperandTextElement.innerText = '';
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const previousOperandTextElement = document.getElementById('previousOperand');
  const currentOperandTextElement = document.getElementById('currentOperand');

  const calculator = new Calculator(
    previousOperandTextElement,
    currentOperandTextElement
  );

  document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => calculator.appendNumber(button.dataset.number));
  });

  document.querySelectorAll('[data-operator]').forEach(button => {
    button.addEventListener('click', () => calculator.chooseOperation(button.dataset.operator));
  });

  document.getElementById('equalsBtn').addEventListener('click', () => calculator.compute());
  document.getElementById('clearBtn').addEventListener('click', () => calculator.clear());
  document.getElementById('deleteBtn').addEventListener('click', () => calculator.delete());

  document.addEventListener('keydown', e => {
    if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
      calculator.appendNumber(e.key);
    }
    if (e.key === '+' || e.key === '-') {
      calculator.chooseOperation(e.key === '-' ? '−' : '+');
    }
    if (e.key === '*') calculator.chooseOperation('×');
    if (e.key === '/') {
      e.preventDefault(); 
      calculator.chooseOperation('÷');
    }
    if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      calculator.compute();
    }
    if (e.key === 'Backspace') {
      calculator.delete();
    }
    if (e.key === 'Escape') {
      calculator.clear();
    }
  });
});