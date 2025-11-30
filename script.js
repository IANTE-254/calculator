// --- Basic math functions ---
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
    if (b === 0) return "Nice try! 🤨 Can't divide by 0.";
    return a / b;
}

// --- Operate function ---
function operate(operator, a, b) {
    a = Number(a);
    b = Number(b);

    switch (operator) {
        case "+": return add(a, b);
        case "-": return subtract(a, b);
        case "*": return multiply(a, b);
        case "/": return divide(a, b);
        default: return null;
    }
}

// --- Calculator State ---
let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let shouldResetDisplay = false;

const display = document.getElementById("display");

// --- Display Functions ---
function appendDigit(digit) {
    if (display.textContent === "0" || shouldResetDisplay) {
        resetDisplay();
    }
    display.textContent += digit;
}

function resetDisplay() {
    display.textContent = "";
    shouldResetDisplay = false;
}

function displayResult(result) {
    if (typeof result === "number") {
        result = Math.round(result * 1000) / 1000; // round to 3 decimals
    }
    display.textContent = result;
    shouldResetDisplay = true;
}

// --- Event Listeners for digits ---
document.querySelectorAll(".digit").forEach(button => {
    button.addEventListener("click", () => appendDigit(button.textContent));
});

// --- Operator Logic ---
function setOperator(op) {
    if (currentOperator !== null) {
        // Prevent evaluation if user presses two operators in a row
        if (shouldResetDisplay) {
            currentOperator = op;
            return;
        }

        // Evaluate existing pair
        secondNumber = display.textContent;
        const result = operate(currentOperator, firstNumber, secondNumber);
        displayResult(result);
        firstNumber = result;
    } else {
        // First time operator pressed
        firstNumber = display.textContent;
    }

    currentOperator = op;
    shouldResetDisplay = true;
}

// Add operator listeners
document.querySelectorAll(".op").forEach(button => {
    button.addEventListener("click", () => setOperator(button.textContent));
});

// --- Equals Button ---
document.getElementById("equals").addEventListener("click", () => {
    if (currentOperator === null) return;

    secondNumber = display.textContent;

    const result = operate(currentOperator, firstNumber, secondNumber);
    displayResult(result);

    firstNumber = result;
    currentOperator = null;
});

// --- Clear Button ---
document.querySelector(".clear").addEventListener("click", clearCalculator);

function clearCalculator() {
    firstNumber = "";
    secondNumber = "";
    currentOperator = null;
    shouldResetDisplay = false;
    display.textContent = "0";
}
