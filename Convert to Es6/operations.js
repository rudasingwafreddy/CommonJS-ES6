// Validate that all inputs are numbers
function isNumber(...values) {
  return values.every((v) => typeof v === "number" && !isNaN(v));
}

export function add(a, b) {
  if (!isNumber(a, b)) return "Invalid input";
  return a + b;
}

export function subtract(a, b) {
  if (!isNumber(a, b)) return "Invalid input";
  return a - b;
}

export function multiply(a, b) {
  if (!isNumber(a, b)) return "Invalid input";
  return a * b;
}

export function divide(a, b) {
  if (!isNumber(a, b)) return "Invalid input";
  if (b === 0) return "Error: Division by zero";
  return a / b;
}

export function power(base, exponent) {
  if (!isNumber(base, exponent)) return "Invalid input";

  if (exponent < 0) {
    if (base === 0) return "Error: Division by zero";
    return 1 / Math.pow(base, -exponent);
  }

  return Math.pow(base, exponent);
}

