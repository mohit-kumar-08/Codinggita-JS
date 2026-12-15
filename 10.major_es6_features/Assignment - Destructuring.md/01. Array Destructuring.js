//1. What is array destructuring in JavaScript? Why do we use it?

// Array destructuring in javascript is a clean way to extract values from arrays and put them into variables.



//2. Predict the output of the following code:
// let employee = ["Riya", 25, "Developer"];
// let [name, age, role] = employee;
// console.log(name);
// console.log(age);
// console.log(role);

// Riya
// 25
// Developer



//3. Find and correct the error in the following code:
// let colors = ["Red", "Green", "Blue"];
// let {first, second, third} = colors;
// console.log(first, second, third);

// let colors = ["Red", "Green", "Blue"];
// let [first, second, third] = colors;
// console.log(first, second, third);



//4. Create an array containing a product's name, price, and quantity. Use array destructuring to store these values in separate variables and print them.

// let product = ["Realme buds 2", 599, 1];
// let [productName, price, quantity] = product;
// console.log(productName, price, quantity);



//5. Given an array of five programming languages, use array destructuring to extract the first three languages into separate variables. Display them.

// let languages = ["JavaScript", "Python", "Rust", "Java", "C++"];
// let [language1, language2, language3] = languages;
// console.log(language1, language2, language3);



//6. Consider the following array:
// let employee = ["Karan", "IT", 25000, "Ahmedabad"];
// Use array destructuring to extract the employee's name, salary, and city into separate variables without directly accessing array indexes.

// let employee = ["Karan", "IT", 25000, "Ahmedabad"];
// let [name, , salary, city] = employee;
// console.log(name, salary, city);



//7. Create an array containing the details of a book: title, author, price, and publication year. Use array destructuring to extract all four values and display them in a meaningful sentence.

// let book = ["Atomic Habits", "James Clear", 599, 2012];
// let [title, author, price, year] = book;
// console.log(`The book ${title} which was published in ${year} by ${author} is of Rs. ${price}`);
