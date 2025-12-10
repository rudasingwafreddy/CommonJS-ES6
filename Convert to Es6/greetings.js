// Export a function that returns a greeting based on time
export function getGreeting(time) {
  if (typeof time !== "number" || time < 0 || time > 23) {
    return `Invalid time: ${time}`;
  }

  if (time < 12) {
    return `Good morning! The time is ${time}:00`;
  } 
  
  if (time < 18) {
    return `Good afternoon! The time is ${time}:00`;
  }

  return `Good evening! The time is ${time}:00`;
}
