//1. How can we access object properties and array elements inside a template literal? Explain with examples.

// we can access object properties and array elements inside template literal by calling them inside ${}



//2. Predict the output:
// let employee = {
//     name: "Meera",
//     department: "HR"
// };
// console.log(`Employee: ${employee.name}`);
// console.log(`Department: ${employee.department}`);

// Employee: Meera
// Department: HR



//3. Predict the output of the following code:
// let colors = ["Red", "Blue", "Green"];
// console.log(`First Color: ${colors[0]}`);
// console.log(`Last Color: ${colors[colors.length - 1]}`);

// First Color: Red
// Last Color: Green



//4. Create an object car with properties brand, model, and year. Display all its details in a single sentence using a template literal.

// let car = {
//     brand : "Maruti",
//     model : "Omni",
//     year : 2013
// };
// console.log(`The car ${model} of ${brand} released in ${year}`);



//5. Create an array containing five city names. Use a template literal and the join() method to display them in the following format:
// My favourite cities are Delhi, Mumbai, Pune, Surat and Jaipur.

// let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];
// console.log(`My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities.at(-1)}`)



//6. Create an object order containing customerName, product, and quantity. Print an order summary using a template literal. Calculate the total price using the product price and quantity.

// let order = {
//     customerName : "Mohit",
//     product : "Realme buds 2",
//     quantity : 1
// };
// let productPrice = 599
// console.log(`
// Customer : ${order.customerName}
// Product : ${order.product}
// Quantity : ${order.quantity}
// Total Price : ${order.quantity * productPrice}`)



//7. Create an array of three student objects. Each object should contain name, branch, and marks. Use a template literal to display the details of the second student in the following format:
// Student Name: Ananya
// Branch: IT
// Marks: 88

// let students = [
//     {name : "Mohit", branch : "CSE", marks : 100},
//     {name : "Ananya", branch : "IT", marks : 88},
//     {name : "Debs", branch : "ECE", marks : 100},
// ];
// console.log(`
// Student Name: ${students[1].name}
// Branch: ${students[1].branch}
// Marks: ${students[1].marks}`);
