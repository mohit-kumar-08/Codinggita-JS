//1. Guess the output of the following code:
// const double = num => num * 2;
// console.log(double(12));

// 24



//2. Debug the following code:
// const add = (a, b) => return a + b;
// console.log(add(10, 15));

// const add = (a, b) => a + b;
// console.log(add(10, 15));



//3. What is implicit return in arrow functions? How is it different from using curly braces and the return keyword?

// Implicit return in arrow function is when we dont write the body of our function in curly braces and don't use return keyword.
// In implicit function, we don't need to use curly braces or return keyword.



//4. Convert the following arrow function into an implicit return (short) form:
// const square = (num) => {
//     return num * num;
// };

// const square = (num) => num * num



//5. Write an arrow function using implicit return that accepts two numbers and returns their average.

let average = (a, b) => (a + b) / 2
