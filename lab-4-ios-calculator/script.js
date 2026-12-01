// ---------- DOM ----------
const display = document.getElementById("display");
const keys = document.getElementById("keys");
const clearBtn = document.getElementById("clear-btn");

// ---------- State ----------
let current = "0";      // number being typed
let previous = null;    // stored left operand
let operator = null;    // + - * /
let overwrite = true;   // next digit replaces the display

const symbols = { "/": "÷", "*": "×", "-": "−", "+": "+" };

// ---------- Logic ----------
function compute(a, op, b) {
  a = parseFloat(a);
  b = parseFloat(b);
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? NaN : a / b;
  }
  return b;
}

function format(value) {
  if (!isFinite(value)) return "Error";
  return String(parseFloat(value.toPrecision(12)));
}

function inputDigit(d) {
  if (current === "Error") current = "0";
  if (overwrite) {
    current = d;
    overwrite = false;
  } else {
    current = current === "0" ? d : current + d;
  }
}

function inputDecimal() {
  if (overwrite || current === "Error") {
    current = "0.";
    overwrite = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
}

function inputDoubleZero() {
  if (overwrite || current === "0") return;
  current += "00";
}

function percent() {
  if (current === "Error") return;
  current = format(parseFloat(current) / 100);
  overwrite = true;
}

function chooseOperator(op) {
  if (current === "Error") return;
  // chain: 2 + 3 + ... evaluates 2 + 3 first
  if (operator && !overwrite) {
    current = format(compute(previous, operator, current));
  }
  previous = current;
  operator = op;
  overwrite = true;
}

function equals() {
  if (!operator || current === "Error") return;
  current = format(compute(previous, operator, current));
  previous = null;
  operator = null;
  overwrite = true;
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  overwrite = true;
}

// ---------- Render ----------
function render() {
  display.textContent = current;
  document.querySelectorAll(".key.op[data-op]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.op === operator && overwrite);
  });
}

// ---------- Events ----------
keys.addEventListener("click", (e) => {
  const btn = e.target.closest(".key");
  if (!btn) return;

  switch (btn.dataset.action) {
    case "digit":       inputDigit(btn.textContent); break;
    case "double-zero": inputDoubleZero(); break;
    case "decimal":     inputDecimal(); break;
    case "percent":     percent(); break;
    case "operator":    chooseOperator(btn.dataset.op); break;
    case "equals":      equals(); break;
    case "clear":       clearAll(); break;
  }
  render();
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (/^[0-9]$/.test(e.key)) inputDigit(e.key);
  else if (e.key === ".") inputDecimal();
  else if (symbols[e.key]) chooseOperator(e.key);
  else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); equals(); }
  else if (e.key === "%") percent();
  else if (e.key === "Escape" || e.key === "Delete") clearAll();
  else if (e.key === "Backspace") {
    current = current.length > 1 && current !== "Error" ? current.slice(0, -1) : "0";
  } else return;
  render();
});

render();
