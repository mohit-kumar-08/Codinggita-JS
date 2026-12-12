//1. What will be shown in the console when this code runs?
// console.log("Total calculated");
// console.warn("Value is missing");
// console.error("Calculation failed");

// Total calculated
// Value is missing (in yellow)
// Calculation failed (in red)



//2. What is the difference between console.log(), console.warn(), and console.error()? When should each one be used? Also explain the use of the debugger statement.

// console.log() is used to print in console in text form
// console.warn() is used to print in console in yellow color like a warning
// console.error() is used to print in console in red color like a danger warning.



//3. Write a program that calculates the sum of 45, 55 and 65. Insert at least three console.log() statements at different points to track how the total changes.

// total = 0
// total += 45
// console.log(total)
// total += 55
// console.log(total)
// total += 65
// console.log(total)



//4. Write a small program that uses console.warn() when a value is missing and console.error() when a serious problem occurs. Show meaningful messages for both.

// console.warn("The value is missing")
// console.error("A serious problem has occured")



//5. Write a function and place the debugger statement inside it. Also write the exact steps a student should follow in Chrome DevTools to pause the code and inspect the variable values.

// function calculate(a, b) {
//   let sum = a + b;
//   debugger;
//   return sum * 2;
// }
