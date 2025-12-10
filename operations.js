// Validate that both inputs are numbers
function isNumber(...values) {
  return values.every((v) => typeof v === "number" && !isNaN(v));
}

function add(a, b) {
  if (!isNumber(a, b)) return "Invalid input";
  return a + b;
}

function subtract(a, b) {
  if (!isNumber(a, b)) return "Invalid input";
  return a - b;
}

function multiply(a, b) {
  if (!isNumber(a, b)) return "Invalid input";
  return a * b;
}

function divide(a, b) {
  if (!isNumber(a, b)) return "Invalid input";
  if (b === 0) return "Error: Division by zero";
  return a / b;
}

function power(base, exponent) {
  if (!isNumber(base, exponent)) return "Invalid input";

  // Handle negative exponents
  if (exponent < 0) {
    if (base === 0) return "Error: Division by zero"; 
    return 1 / Math.pow(base, -exponent);
  }

  return Math.pow(base, exponent);
}

// Export using CommonJS
module.exports = {
  add,
  subtract,
  multiply,
  divide,
  power
};