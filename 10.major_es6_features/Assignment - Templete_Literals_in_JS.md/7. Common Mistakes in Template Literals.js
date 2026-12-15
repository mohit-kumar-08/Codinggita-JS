//1. Which symbol is used to create template literals in JavaScript? Why can't we use single or double quotes for interpolation?

// backticks is used to create template literals in JavaScript. We can't use quotes for interpolation.



//2. Predict the output:
// let name = "Rohit";
// console.log(`Hello name`);
// console.log(`Hello ${name}`);

// Hello name
// Hello Rohit



//3. Find and correct the errors in the following code:
// let price = 500;
// console.log("The price is ${price}");

// let price = 500;
// console.log(`The price is ${price}`);



//4. Write the correct syntax to insert a variable named courseName into a template literal.

// let courseName = "B.Tech CSE AI/ML";
// console.log(`Course Name : ${courseName}`);



//5. Find and correct all the mistakes in the following code:
// let name = "Sneha";
// let age = 21;
// let message = "My name is ${name}
// I am ${age} years old.";
// console.log(message);

// let name = "Sneha";
// let age = 21;
// let message = `My name is ${name}
// I am ${age} years old.`;
// console.log(message);



//6. A student writes the following code but expects the output to be Total: 100.
// let a = 40;
// let b = 60;
// console.log(`Total: a + b`);
// Identify the mistake and rewrite the correct statement.

// let a = 40;
// let b = 60;
// console.log(`Total: ${a + b}`);



//7. Write a JavaScript program using template literals to display the following output. Make sure that you use backticks, variable interpolation, and expressions correctly.
// Product: Headphones
// Quantity: 2
// Price per item: Rs. 1500
// Total Amount: Rs. 3000

// let product = "Headphones";
// let quantity = 2;
// let price = 1500;
// console.log(`Product: ${product}
// Quantity: ${quantity}
// Price per item: Rs. ${price}
// Total Amount: Rs. ${quantity * price}`);
