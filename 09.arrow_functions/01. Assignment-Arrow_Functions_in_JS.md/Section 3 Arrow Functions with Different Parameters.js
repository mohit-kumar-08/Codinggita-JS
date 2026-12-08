//1. Guess the output of the following code:
// const square = num => {
//     console.log(num * num);
// };
// square(6);

// 36



//2. Debug the following code:
// const greet = name {
//     console.log("Hello " + name);
// };
// greet("Rahul");

// const greet = name => {
//     console.log("Hello " + name);
// };
// greet("Rahul");



//3. When are parentheses around parameters optional in an arrow function? When are they compulsory?

// Parantheses are optional in an arrow functoion when there is only one parameter. When there are no parameters or multiple parameters, then the paranthesis are compulsory.



//4. Write an arrow function without any parameters that prints "Learning JavaScript is fun!".

// let msgPrint = () => {
//     console.log("Learning JavaScript is fun!")
// };



//5. Write three arrow functions:
// One with no parameters
// One with a single parameter (to find the cube of a number)
// One with two parameters (to find the product of two numbers)

let func1 = () => {console.log("Function 1")};
let cube = a => {console.log(a ** 3)};
let product = (a, b) => {console.log(a * b)};
