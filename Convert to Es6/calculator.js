// Import ES6 functions
import { add, subtract, multiply, divide, power } from "./operations.js";

// Call functions
const sum = add(20, 10);
const diff = subtract(30, 12);
const product = multiply(6, 5);
const quotient = divide(40, 8);
const pow = power(3, 3);

// Store results
const results = { sum, diff, product, quotient, pow };

// Loop and display
for (const key in results) {
  console.log(`${key} → ${results[key]}`);
}
