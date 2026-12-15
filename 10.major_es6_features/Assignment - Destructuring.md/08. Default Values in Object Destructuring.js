//1. What are default values in object destructuring? When does JavaScript use a default value?

// default values are values we assign to a variable in destructuring so that if there is not value assigned to it, then it can use the default value.



//2. Predict the output:
// let employee = {
//     name: "Kunal"
// };
// let { name, salary = 25000 } = employee;
// console.log(name);
// console.log(salary);

// Kunal
// 25000



//3. Find and correct the mistake in the following code:
// let user = {
//     username: "admin"
// };
// let { username, role = "User" } = user;
// console.log(username);
// console.log(role);

// let user = {
//     username: "admin"
// };
// let { username, role = "Admin" } = user;
// console.log(username);
// console.log(role);



//4. Create an object student containing only name and branch. Use destructuring to extract name, branch, and semester. Set the default value of semester to 3.

// let student = {
//     name : "Mohit",
//     branch : "CSE"
// };
// let {name, branch, semester = 3} = student;
// console.log(name,  branch, semester);



//5. Given the following object, use destructuring with default values:
// let order = {
//     product: "Headphones",
//     quantity: 2
// };
// Extract product, quantity and deliveryStatus.
// Default deliveryStatus = "Pending"

// let order = {
//     product: "Headphones",
//     quantity: 2
// };
// let {product, quantity, deliveryStatus = "Pending"} = order;
// console.log(product, quantity, deliveryStatus);



//6. Predict the output and explain the difference between a missing property and a property containing null.
// let user = {
//     name: "Aarav",
//     city: null
// };
// let { name, city = "Ahmedabad", country = "India" } = user;
// console.log(name);
// console.log(city);
// console.log(country);

// Aarav
// null
// India

//7. Create an object event containing eventName and location. Use destructuring to extract eventName, location, date, and organizer. Set default values of "Not Announced" for date and "College Committee" for organizer. Display all four details.

// let event = {
//     eventName : "kbcecw",
//     location : "nlwncnw"
// };
// let {eventName, location, date = "Not Announced", organizer = "college Committee"} = event;
// console.log(eventName, location, date, organizer);
