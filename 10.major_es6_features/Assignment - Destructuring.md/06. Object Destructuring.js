//1. What is object destructuring in JavaScript? How is it different from array destructuring?

// Array destructuring in javascript is a clean way to extract values from objects and put them into variables.



//2. Predict the output:
// let car = {
//     brand: "Toyota",
//     model: "Fortuner",
//     year: 2024
// };
// let { brand, model, year } = car;
// console.log(brand);
// console.log(model);
// console.log(year);

// Toyota
// Fortuner
// 2024



//3. Find and correct the error in the following code:
// let employee = {
//     name: "Rohan",
//     salary: 35000,
//     department: "Sales"
// };
// let { employeeName, salary, department } = employee;
// console.log(employeeName, salary, department);

// let employee = {
//     name: "Rohan",
//     salary: 35000,
//     department: "Sales"
// };
// let { name, salary, department } = employee;
// console.log(name, salary, department);



//4. Create an object mobile containing brand, model, price, and color. Use object destructuring to extract all the properties into separate variables and display them.

// let mobile = {
//     brand : "Samsung",
//     model : "S26 Ultra",
//     price : 15000,
//     color : "Yellow"
// };
// let {brand, model, price, color} = mobile;
// console.log(brand, model, price, color);



//5. Given the following object, extract only name and city using object destructuring:
// let person = {
//     name: "Neha",
//     age: 22,
//     city: "Vadodara",
//     profession: "Designer",
//     country: "India"
// };

// let person = {
//     name: "Neha",
//     age: 22,
//     city: "Vadodara",
//     profession: "Designer",
//     country: "India"
// };
// let {name, city} = person;
// console.log(name, city);



//6. Consider the following object:
// let course = {
//     courseName: "Full Stack Development",
//     duration: "6 Months",
//     fees: 30000,
//     mode: "Online"
// };
// Use object destructuring to extract courseName, fees, and mode. Do not follow the order in which the properties are written in the object.

// let course = {
//     courseName: "Full Stack Development",
//     duration: "6 Months",
//     fees: 30000,
//     mode: "Online"
// };
// let {fees, courseName ,mode} = course;
// console.log(`The fees of ${mode} course, ${courseName} is ${fees}`);



//7. Create an object movie containing name, director, rating, and releaseYear. Use object destructuring to extract the details and display them in a meaningful sentence.

// let movie = {
//     name : "eckkeuclw",
//     director : "ewkbneicbil",
//     rating : 9.2,
//     releaseYear : 2033
// };
// let {name, director, rating, releaseYear} = movie;
// console.log(name, director, rating, releaseYear);
