let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

const displayInput = document.getElementById('displayInput');
const displayResult = document.getElementById('displayResult');

function updateDisplay() {
    displayInput.textContent = currentInput;
    if (previousInput && operator) {
        displayResult.textContent = `${previousInput} ${operator}`;
    } else {
        displayResult.textContent = '';
    }
}

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    
    if (currentInput === '0') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    
    if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

function appendOperator(op) {
    const inputValue = parseFloat(currentInput);
    
    if (previousInput === '') {
        previousInput = inputValue;
    } else if (operator) {
        const result = calculateResult();
        previousInput = result;
        currentInput = String(result);
    }
    
    operator = op;
    shouldResetDisplay = true;
    updateDisplay();
}

function calculateResult() {
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) return currentInput;
    
    let result;
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '−':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                return 'Error';
            }
            result = prev / current;
            break;
        default:
            return currentInput;
    }
    
    // Round to avoid floating point precision issues
    return Math.round(result * 100000000) / 100000000;
}

function calculate() {
    if (operator === null) return;
    
    const result = calculateResult();
    
    if (result === 'Error') {
        currentInput = 'Error';
        previousInput = '';
        operator = null;
    } else {
        currentInput = String(result);
        previousInput = '';
        operator = null;
    }
    
    shouldResetDisplay = true;
    updateDisplay();
}

function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

// Initialize display
updateDisplay();
