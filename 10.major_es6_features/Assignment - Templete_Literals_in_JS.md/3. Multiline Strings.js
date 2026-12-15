//1. What is a multiline string? How do template literals make it easier to create multiline strings?

// A multiline string is a string which consist of multiple lines. template literals make it easier to create multiline strings as we don't need to write \n for next line.



//2. Predict the output of the following code:
// let message = `
// JavaScript
// Python
// Java
// `;
// console.log(message);

// JavaScript
// Python
// Java
// 



//3. Find and correct the error in the following code to print the message on three separate lines:
// let details = "Name: Riya
// Age: 20
// Course: B.Tech";
// console.log(details);

// let details = `Name: Riya
// Age: 20
// Course: B.Tech`;
// console.log(details);



//4. Create a multiline string using template literals to display the following details:
// Employee Details
// Name: Karan
// Department: Development
// Salary: 30000

// let details = `Employee Details
// Name: Karan
// Department: Development
// Salary: 30000`



//5. Create a multiline string to display a restaurant menu containing at least four food items with their prices.

// let menu = `Restaurant Menu
// Roti : ₹10
// Sabji : ₹25
// Dal : ₹15
// Milk : ₹20`
// console.log(menu)



//6. Write a JavaScript program that stores a university notice in a multiline string and displays it in the following format:
// IMPORTANT NOTICE
// ----------------
// Examination starts from 15 January.
// Students must carry their ID cards.
// Report 30 minutes before the exam.

// let notice = `IMPORTANT NOTICE
// ----------------
// Examination starts from 15 January.
// Students must carry their ID cards.
// Report 30 minutes before the exam.`
// console.log(notice);



//7. Create a multiline string for an invoice containing customer details, product details, quantity, price, and total amount. Store the values in separate variables and display them using template literals.

// let customerName = "newjn";
// let productName = "pcemie38";
// let quantity = 12;
// let price = 21992;
// console.log(`
// Customer Name : ${customerName}
// Product Name : ${productName}
// Product quantity : ${quantity}
// Product price : ${price}
// Total Price : ${quantity * price}`);
