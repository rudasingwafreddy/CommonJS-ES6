// Import multiply from operations.js
const { multiply } = require("./operations");

const a = 6;
const b = 7;

const result = multiply(a, b);

// Check if even or odd
let type;
if (typeof result === "number") {
  type = result % 2 === 0 ? "Even Number" : "Odd Number";
} else {
  type = "Invalid Result";
}

// Display using template literals
console.log(`${a} × ${b} = ${result} (${type})`);
