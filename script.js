let display = document.getElementById('display');

function appendNumber(number) {
  display.value += number;
}

function appendOperator(operator) {
  if (display.value === '') return; // Prevent starting with an operator

  const lastChar = display.value.slice(-1);
  const operators = ['+', '-', '*', '/'];

  if (operators.includes(lastChar)) {
    // Replace the last operator with the new one
    display.value = display.value.slice(0, -1) + operator;
  } else {
    display.value += operator;
  }
}

function appendDot() {
  // Prevent multiple dots in one number
  let lastNumber = display.value.split(/[\+\-\*\/]/).pop();
  if (!lastNumber.includes('.')) {
    display.value += '.';
  }
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  if (display.value === '') return;

  // Remove trailing operator if exists
  const lastChar = display.value.slice(-1);
  const operators = ['+', '-', '*', '/'];
  if (operators.includes(lastChar)) {
    display.value = display.value.slice(0, -1);
  }

  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}