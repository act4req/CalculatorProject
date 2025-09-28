// Math functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero!";
    }
    return a / b;
}

function operate(operator, a, b) {
    switch (operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return null;
    }
}

// Calculator logic
const display = document.querySelector('.display');
let firstNumber = null;
let secondNumber = null;
let currentOperator = null;
let shouldResetDisplay = false;

function updateDisplay(value) {
    display.textContent = value;
}

function clearCalculator() {
    firstNumber = null;
    secondNumber = null;
    currentOperator = null;
    shouldResetDisplay = false;
    updateDisplay('0');
}

function handleDigit(digit) {
    if (shouldResetDisplay) {
        updateDisplay(digit);
        shouldResetDisplay = false;
    } else if (display.textContent === '0' || display.textContent === 'Error: Division by zero!') {
        updateDisplay(digit);
    } else {
        updateDisplay(display.textContent + digit);
    }
}

function handleDecimal() {
    if (shouldResetDisplay) {
        updateDisplay('0.');
        shouldResetDisplay = false;
    } else if (!display.textContent.includes('.')) {
        updateDisplay(display.textContent + '.');
    }
}

function handleOperator(operator) {
    const currentValue = parseFloat(display.textContent);
    
    if (display.textContent === 'Error: Division by zero!') {
        return;
    }

    if (currentOperator && !shouldResetDisplay) {
        secondNumber = currentValue;
        const result = operate(currentOperator, firstNumber, secondNumber);
        if (typeof result === 'string') {
            updateDisplay(result);
            firstNumber = null;
        } else {
            const roundedResult = Math.round(result * 100000000) / 100000000; // Round to 8 decimal places
            updateDisplay(roundedResult);
            firstNumber = roundedResult;
        }
        shouldResetDisplay = true;
    } else {
        firstNumber = currentValue;
        shouldResetDisplay = true;
    }
    
    currentOperator = operator;
}

function handleEquals() {
    if (currentOperator === null || shouldResetDisplay) return;
    
    const currentValue = parseFloat(display.textContent);
    secondNumber = currentValue;
    const result = operate(currentOperator, firstNumber, secondNumber);
    
    if (typeof result === 'string') {
        updateDisplay(result);
    } else {
        const roundedResult = Math.round(result * 100000000) / 100000000;
        updateDisplay(roundedResult);
    }
    
    firstNumber = null;
    currentOperator = null;
    shouldResetDisplay = true;
}

function handleBackspace() {
    const currentText = display.textContent;
    if (currentText.length > 1) {
        updateDisplay(currentText.slice(0, -1));
    } else {
        updateDisplay('0');
    }
}

// Event listeners
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.classList.contains('digit')) {
            handleDigit(button.textContent);
        } else if (button.classList.contains('operator')) {
            handleOperator(button.textContent);
        } else if (button.classList.contains('equals')) {
            handleEquals();
        } else if (button.classList.contains('clear')) {
            clearCalculator();
        } else if (button.classList.contains('decimal')) {
            handleDecimal();
        } else if (button.classList.contains('backspace')) {
            handleBackspace();
        }
    });
});

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (/[0-9]/.test(key)) {
        handleDigit(key);
    } else if (key === '.') {
        handleDecimal();
    } else if (['+', '-', '*', '/'].includes(key)) {
        handleOperator(key);
    } else if (key === '=' || key === 'Enter') {
        handleEquals();
    } else if (key === 'Backspace') {
        handleBackspace();
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearCalculator();
    }
});