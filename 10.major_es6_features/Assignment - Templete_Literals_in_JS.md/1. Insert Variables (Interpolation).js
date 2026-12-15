//1. What is the purpose of ${} in template literals? Explain with a simple example.

// In template literals ${} is used to enter code snippets so they do their fuction and their output is written.



//2.Predict the output of the following code:
// let firstName = "Rahul";
// let city = "Ahmedabad";
// console.log(`My name is ${firstName} and I live in ${city}.`);

// My name is Rahul and I live in Ahmedabad.



//3. Find and correct the error in the following code:
// let product = "Laptop";
// let price = 45000;
// let message = "The ${product} costs Rs. ${price}";
// console.log(message);

// let product = "Laptop";
// let price = 45000;
// let message = `The ${product} costs Rs. ${price}`;
// console.log(message);



//4. Create variables studentName, collegeName, and semester. Use template literals to print the following message:

// let studentName = "Mohit";
// let collegeName = "CodingGita";
// let semester = 1;
// console.log(`My name is ${studentName}. I study at ${collegeName} College in semester ${semester}.`);



//5. Create variables movieName, actor, and releaseYear. Print a sentence using all three variables inside a template literal.

// let movieName = "Life";
// let actor = "Mohit";
// let releaseYear = 2008;
// console.log(`The movie of ${actor} which released in ${releaseYear} is ${movieName}`);



//6. What is the difference between the following two statements? Explain why their outputs are different.
// let name = "Amit";
// console.log(`Hello ${name}`);
// console.log(`Hello name`);

// ${name} is a template literal which treat name is a variable name whereas name is treated as string.



//7. Create variables itemName, quantity, and price. Calculate the total amount and print the following message using a template literal:
// You purchased 3 notebooks at Rs. 50 each. Total amount: Rs. 150.

let itemName = "notebooks";
let quantity = 3;
let price = 50;
console.log(`You purchased ${quantity} ${itemName} at Rs. ${price} each. Total amount: Rs. ${price * quantity}`);
