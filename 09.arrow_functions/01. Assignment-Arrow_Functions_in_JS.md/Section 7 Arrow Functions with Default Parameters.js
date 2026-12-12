//1. Guess the output of the following code:
// const greet = (name = "Guest") => {
//     console.log("Hello " + name);
// };

// greet();
// greet("Arjun");

// Hello Guest
// Hello Arjun



//2. Debug the following code:
// const greet = (name = "Guest") {
//     console.log("Hello " + name);
// };
// greet();

// const greet = (name = "Guest") => {
//     console.log("Hello " + name);
// };
// greet();



//3. What are default parameters in an arrow function? When does the default value get used?

// Default parameters are presetted parameters in an arrow function which are used by function if no arguments are entered by user.



//4. Write an arrow function named welcome that accepts a parameter name with a default value of "Student" and prints "Welcome, [name]!".

// let welcome = (name = "Student") => {
//     console.log(`Welcome ${name}!`)
// }



//5. Create an arrow function that accepts two parameters: a and b, where b has a default value of 10. The function should return the sum of a and b.

// let sum = (a, b = 10) => a + b
