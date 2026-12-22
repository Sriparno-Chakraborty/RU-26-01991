const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultEl = document.getElementById("result");
const statusEl = document.getElementById("status");
const resultBox = document.querySelector(".result-box");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const clearBtn = document.getElementById("clearBtn");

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
    return null;
  }
  return a / b;
}

function animateBox(className) {
  resultBox.classList.remove("pop", "shake");
  void resultBox.offsetWidth;
  resultBox.classList.add(className);
}

function calculate(operation) {
  const rawA = num1Input.value.trim();
  const rawB = num2Input.value.trim();

  if (rawA === "" || rawB === "") {
    resultEl.textContent = "--";
    statusEl.textContent = "Please enter both numbers.";
    statusEl.classList.add("error");
    animateBox("shake");
    return;
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    resultEl.textContent = "--";
    statusEl.textContent = "Invalid numeric input.";
    statusEl.classList.add("error");
    animateBox("shake");
    return;
  }

  let output;
  let symbol;

  if (operation === "add") {
    output = add(a, b);
    symbol = "+";
  } else if (operation === "subtract") {
    output = subtract(a, b);
    symbol = "-";
  } else if (operation === "multiply") {
    output = multiply(a, b);
    symbol = "×";
  } else if (operation === "divide") {
    if (b === 0) {
      resultEl.textContent = "Error";
      statusEl.textContent = "Cannot divide by zero.";
      statusEl.classList.add("error");
      animateBox("shake");
      return;
    }
    output = divide(a, b);
    symbol = "÷";
  }

  const formatted = Number.isInteger(output) ? String(output) : String(Number(output.toFixed(6)));
  resultEl.textContent = formatted;
  statusEl.textContent = `${a} ${symbol} ${b} = ${formatted}`;
  statusEl.classList.remove("error");
  animateBox("pop");
}

addBtn.addEventListener("click", () => calculate("add"));
subBtn.addEventListener("click", () => calculate("subtract"));
mulBtn.addEventListener("click", () => calculate("multiply"));
divBtn.addEventListener("click", () => calculate("divide"));

clearBtn.addEventListener("click", () => {
  num1Input.value = "";
  num2Input.value = "";
  resultEl.textContent = "--";
  statusEl.textContent = "Cleared.";
  statusEl.classList.remove("error");
});