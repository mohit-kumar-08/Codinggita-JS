//1. What is the purpose of using a ternary operator inside ${}? Explain with a simple example.

// ternary operator are used inside ${} to print value of variables inside a string without declaring a new variable.



//2. Predict the output:
// let age = 17;
// console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);

// Entry: Not Allowed



//3. Predict the output of the following code:
// let temperature = 38;
// let message = `Weather: ${
//     temperature > 40 ? "Very Hot" :
//     temperature >= 30 ? "Hot" : "Pleasant"
// }`;
// console.log(message);

// Weather: Hot



//4. Create a variable balance. Use a ternary operator inside a template literal to display "Sufficient Balance" if the balance is greater than or equal to 500, otherwise display "Low Balance".

// let balance = 99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999;
// console.log(`Balance Status: ${balance >= 500 ? "Sufficient Balance" : "Low Balance"}`)



//5. Create a variable attendance. Display "Eligible for Exam" if attendance is at least 75%, otherwise display "Not Eligible" using a template literal and ternary operator.

// let attendance = 100;
// console.log(`Exam Eligiblity: ${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}`);



//6. Create a variable number. Use a nested ternary operator inside a template literal to display whether the number is positive, negative, or zero.

// let number = 5;
// console.log(`Number is ${number > 0 ? "Positive" : number < 0 ? "Negative" : "Zero"}`);



//7. Create variables marks and studentName. Use a nested ternary operator inside a template literal to display the student's result according to the following conditions:
// Marks greater than or equal to 90: Excellent
// Marks greater than or equal to 75: Very Good
// Marks greater than or equal to 50: Pass
// Otherwise: Fail

// let studentName = "Mohit";
// let marks = 100;
// console.log(`Result of ${studentName} is ${marks >= 90 ? "Excellent" : marks >= 75 ? "Very Good" : marks >= 50 ? "Pass" : "Fail"}`)
