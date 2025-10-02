/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/
let currentInput = "";   // What the user is typing
let storedInput = "";    // Previous number before operator
let operator = null;     // +, -, *, /


/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector(".display");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");


/*----------------------------- Event Listeners -----------------------------*/
// Number button clicks
numberButtons.forEach(button => {
  button.addEventListener("click", () => {
    handleNumber(button.textContent);
  });
});

// Operator button clicks
operatorButtons.forEach(button => {
  button.addEventListener("click", () => {
    handleOperator(button.textContent);
  });
});

// Equals button click
equalsButton.addEventListener("click", calculate);


/*-------------------------------- Functions --------------------------------*/
function handleNumber(num) {
  // Prevent leading zeros like "000"
  if (num === "0" && currentInput === "0") return;

  currentInput += num;
  updateDisplay(currentInput);
}

function handleOperator(op) {
  if (op === "C") {
    clearCalculator();
    return;
  }

  if (currentInput === "" && storedInput === "") return; // ignore if nothing entered

  if (storedInput && currentInput) {
    // If there's already a number stored, calculate before chaining operator
    calculate();
  } else {
    storedInput = currentInput;
    currentInput = "";
  }

  operator = op;
}
// used Chat GPT to genrated the Swicth Function (Switch function executes the use of the operator) as well as explain parseFloat (used essintially to generate decimals).
function calculate() {
  if (storedInput === "" || currentInput === "" || operator === null) return;

  const first = parseFloat(storedInput);
  const second = parseFloat(currentInput);
  let result;

  switch (operator) {
    case "+": result = first + second; break;
    case "-": result = first - second; break;
    case "*": result = first * second; break;
    case "/": result = second !== 0 ? first / second : "Error"; break;
    default: return;
  }

  updateDisplay(result);
  storedInput = result.toString();
  currentInput = "";
  operator = null;
}

function clearCalculator() {
  currentInput = "";
  storedInput = "";
  operator = null;
  updateDisplay("0");
}

function updateDisplay(value) {
  display.textContent = value;
}

// Initialize display
updateDisplay("0");
