// Import all functions from operations.js
const ops = require("./operations");

// Call each function with sample values
const sum = ops.add(20, 10);          // 20 + 10 = 30
const diff = ops.subtract(30, 12);    // 30 - 12 = 18
const product = ops.multiply(6, 5);   // 6 * 5 = 30
const quotient = ops.divide(40, 8);   // 40 / 8 = 5
const pow = ops.power(3, 3);          // 3^3 = 27

// Save the results inside an object
const results = { sum, diff, product, quotient, pow };

// Loop through the object and log each key → value
for (const key in results) {
  console.log(`${key} → ${results[key]}`);
}
