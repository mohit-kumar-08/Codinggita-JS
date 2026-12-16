//1. What is destructuring in function parameters? Why is it useful when passing objects to functions?

// Array destructuring in javascript is a clean way to extract values from functions and put them into variables.



//2. Predict the output:
// function display({ name, city }) {
//     console.log(`${name} lives in ${city}`);
// }
// display({
//     name: "Ishita",
//     city: "Mumbai"
// });

// Ishita lives in Mumbai



//3. Find and correct the error in the following code:
// function showProduct({ name, price }) {
//     console.log(name);
//     console.log(price);
// }
// showProduct("Laptop", 50000);

// function showProduct({ name, price }) {
//     console.log(name);
//     console.log(price);
// }
// showProduct({name : "Laptop", price : 50000});



//4. Create a function showEmployee() that accepts an object containing name, department, and salary as parameters. Use destructuring directly in the function parameters and display all the details.

// function showEmployee({name, department, salary}) {
//     console.log(name)
//     console.log(department)
//     console.log(salary)
// };
// showEmployee({name : "ewkfe", department : 'CSE', salary : 100000});



//5. Create a function displayBook() that accepts an object containing title, author, and price. Use parameter destructuring to display the book details.

// function displayBook({title, author, price}) {
//     console.log(title)
//     console.log(author)
//     console.log(price)
// };
// displayBook({title : "Atomic Habits", author : "James Clear", price : 599});



//6. Consider the following function:
// Complete the function using parameter destructuring. Calculate the final bill amount after subtracting the discount.
// Call the function with an object containing all three properties.

// function calculateBill({ price, quantity, discount }) {
//     console.log((price * quantity) - discount)
// };
// calculateBill({price : 599, quantity : 1, discount : 400})



//7. Create a function displayStudent() that accepts a student object containing name, branch, and a nested address object with city and state.

// function displayStudent({name, branch, address : {city, state}}) {
//     console.log(name)
//     console.log(branch)
//     console.log(city)
//     console.log(state)
// };
// displayStudent({name : "Mohit", branch : "CSE", address : {city : "Jaipur", state : "Rajasthan"}});
