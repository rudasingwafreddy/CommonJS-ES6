function convertCelsius(celsius) {
  if (typeof celsius !== "number") {
    return `Invalid temperature: ${celsius}`;
  }

  // Convert to Fahrenheit
  const fahrenheit = (celsius * 9) / 5 + 32;

  // Temperature category
  let status = "";
  if (celsius > 30) {
    status = "Hot";
  } else if (celsius >= 15) {
    status = "Warm";
  } else {
    status = "Cold";
  }

  // Return template literal
  return `${celsius}°C = ${fahrenheit}°F (${status})`;
}

// Example logs (optional)
console.log(convertCelsius(30));  // 30°C = 86°F (Warm)
console.log(convertCelsius(35));  // Hot
console.log(convertCelsius(10));  // Cold

// Export if needed:
module.exports = { convertCelsius };
