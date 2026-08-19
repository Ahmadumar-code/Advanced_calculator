const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".button-container button");

let previousValue = "";
let operator = "";

let lastResult = null;
let lastOperator = "";
let lastOperand = "";

let justCalculated = false;
let errorState = false;

// ========================================
// BUTTON CLICK
// ========================================

buttons.forEach((button) => {
  button.addEventListener("click", function (event) {
    const clickedButton = event.target;

    const buttonText = clickedButton.innerText;

    const buttonType = clickedButton.dataset.type;

    // ========================================
    // NUMBER
    // ========================================

    if (buttonType === "number") {
      if (errorState) {
        clearCalculator();
      }

      if (justCalculated) {
        display.value = "";

        previousValue = "";

        operator = "";

        justCalculated = false;
      }

      display.value += buttonText;
    }

    // ========================================
    // DECIMAL
    // ========================================

    if (buttonType === "decimal") {
      if (errorState) {
        clearCalculator();
      }

      if (justCalculated) {
        display.value = "";

        previousValue = "";

        operator = "";

        justCalculated = false;
      }

      if (!display.value.includes(".")) {
        if (display.value === "") {
          display.value = "0.";
        } else {
          display.value += ".";
        }
      }
    }

    // ========================================
    // OPERATOR
    // ========================================

    if (buttonType === "operator") {
      if (errorState) {
        return;
      }

      // No number entered yet
      if (display.value === "") {
        return;
      }

      // Operator pressed after calculation
      if (justCalculated) {
        previousValue = display.value;

        operator = buttonText;

        justCalculated = false;

        display.value = "";

        return;
      }

      // Change operator
      if (previousValue !== "" && display.value === "") {
        operator = buttonText;

        return;
      }

      previousValue = display.value;

      operator = buttonText;

      display.value = "";
    }

    // ========================================
    // EQUAL
    // ========================================

    if (buttonType === "equal") {
      calculate();
    }

    // ========================================
    // PERCENTAGE
    // ========================================

    if (buttonType === "percentage") {
      if (display.value === "") {
        return;
      }

      if (errorState) {
        return;
      }

      const number = Number(display.value);

      const result = number / 100;

      display.value = result;

      justCalculated = true;
    }

    // ========================================
    // SIGN CHANGE
    // ========================================

    if (buttonType === "sign-change") {
      if (display.value === "") {
        return;
      }

      if (errorState) {
        return;
      }

      const number = Number(display.value);

      const result = -number;

      display.value = result;
    }

    // ========================================
    // DELETE
    // ========================================

    if (buttonType === "delete") {
      if (errorState) {
        clearCalculator();

        return;
      }

      if (justCalculated) {
        justCalculated = false;
      }

      display.value = display.value.slice(0, -1);
    }

    // ========================================
    // CLEAR
    // ========================================

    if (buttonType === "clear") {
      clearCalculator();
    }
  });
});

// ========================================
// CALCULATE FUNCTION
// ========================================

function calculate() {
  if (errorState) {
    return;
  }

  // ========================================
  // REPEATED EQUAL
  // ========================================

  if (justCalculated && lastOperator !== "" && lastOperand !== "") {
    const firstNumber = Number(display.value);

    const secondNumber = Number(lastOperand);

    const result = performCalculation(firstNumber, secondNumber, lastOperator);

    if (result === "ERROR") {
      showError("Cannot divide by zero");

      return;
    }

    display.value = result;

    lastResult = result;

    return;
  }

  // ========================================
  // VALIDATION
  // ========================================

  if (previousValue === "") {
    showError("Enter a number");

    return;
  }

  if (operator === "") {
    showError("Select an operator");

    return;
  }

  if (display.value === "") {
    showError("Enter second number");

    return;
  }

  // ========================================
  // NUMBERS
  // ========================================

  const firstNumber = Number(previousValue);

  const secondNumber = Number(display.value);

  // ========================================
  // CALCULATION
  // ========================================

  const result = performCalculation(firstNumber, secondNumber, operator);

  // ========================================
  // ERROR
  // ========================================

  if (result === "ERROR") {
    showError("Cannot divide by zero");

    return;
  }

  // ========================================
  // SAVE RESULT
  // ========================================

  display.value = result;

  lastResult = result;

  lastOperator = operator;

  lastOperand = secondNumber;

  justCalculated = true;

  previousValue = "";

  operator = "";
}

// ========================================
// PERFORM CALCULATION
// ========================================

function performCalculation(firstNumber, secondNumber, operator) {
  switch (operator) {
    case "+":
      return firstNumber + secondNumber;

    case "-":
      return firstNumber - secondNumber;

    case "X":
      return firstNumber * secondNumber;

    case "/":
      if (secondNumber === 0) {
        return "ERROR";
      }

      return firstNumber / secondNumber;

    default:
      return "ERROR";
  }
}

// ========================================
// CLEAR CALCULATOR
// ========================================

function clearCalculator() {
  display.value = "";

  previousValue = "";

  operator = "";

  lastResult = null;

  lastOperator = "";

  lastOperand = "";

  justCalculated = false;

  errorState = false;
}

// ========================================
// ERROR
// ========================================

function showError(message) {
  display.value = message;

  errorState = true;

  previousValue = "";

  operator = "";

  justCalculated = false;
}

// ========================================
// KEYBOARD SUPPORT
// ========================================

document.addEventListener("keydown", function (event) {
  const key = event.key;

  // Numbers

  if (key >= "0" && key <= "9") {
    const button = document.querySelector(`[data-type="number"]`);

    handleKeyboardNumber(key);

    return;
  }

  // Decimal

  if (key === ".") {
    handleKeyboardDecimal();

    return;
  }

  // Operators

  if (key === "+" || key === "-" || key === "*" || key === "/") {
    let operatorSymbol = key;

    if (key === "*") {
      operatorSymbol = "X";
    }

    handleKeyboardOperator(operatorSymbol);

    return;
  }

  // Equal

  if (key === "Enter" || key === "=") {
    calculate();

    return;
  }

  // Backspace

  if (key === "Backspace") {
    display.value = display.value.slice(0, -1);

    return;
  }

  // Escape = Clear

  if (key === "Escape") {
    clearCalculator();

    return;
  }

  // Percentage

  if (key === "%") {
    if (display.value !== "") {
      const number = Number(display.value);

      display.value = number / 100;
    }

    return;
  }
});

// ========================================
// KEYBOARD NUMBER
// ========================================

function handleKeyboardNumber(number) {
  if (errorState) {
    clearCalculator();
  }

  if (justCalculated) {
    display.value = "";

    previousValue = "";

    operator = "";

    justCalculated = false;
  }

  display.value += number;
}

// ========================================
// KEYBOARD DECIMAL
// ========================================

function handleKeyboardDecimal() {
  if (errorState) {
    clearCalculator();
  }

  if (justCalculated) {
    display.value = "";

    previousValue = "";

    operator = "";

    justCalculated = false;
  }

  if (!display.value.includes(".")) {
    if (display.value === "") {
      display.value = "0.";
    } else {
      display.value += ".";
    }
  }
}

// ========================================
// KEYBOARD OPERATOR
// ========================================

function handleKeyboardOperator(operatorSymbol) {
  if (errorState) {
    return;
  }

  if (display.value === "") {
    return;
  }

  if (justCalculated) {
    previousValue = display.value;

    operator = operatorSymbol;

    display.value = "";

    justCalculated = false;

    return;
  }

  if (previousValue !== "" && display.value === "") {
    operator = operatorSymbol;

    return;
  }

  previousValue = display.value;

  operator = operatorSymbol;

  display.value = "";
}
