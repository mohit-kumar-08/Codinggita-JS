//1. What is variable renaming in object destructuring? Why do we use it?

// Variable renaming in array destructuring in javascript is a clean way to extract values from arrays and put them into renamed variables.



//2. Predict the output:
// let user = {
//     name: "Dhruv",
//     age: 24
// };
// let { name: userName, age: userAge } = user;
// console.log(userName);
// console.log(userAge);

// Dhruv
// 24



//3. Find and correct the error in the following code:
// let product = {
//     name: "Keyboard",
//     price: 1200
// };
// let { name: productName, price } = product;
// console.log(name);
// console.log(price);

// let product = {
//     name: "Keyboard",
//     price: 1200
// };
// let { name: productName, price } = product;
// console.log(productName);
// console.log(price);



//4. Given the following object, extract name as customerName and city as customerCity:
// let customer = {
//     name: "Priya",
//     city: "Rajkot",
//     age: 25
// };

// let customer = {
//     name: "Priya",
//     city: "Rajkot",
//     age: 25
// };
// let {name : customerName, city : customerCity} = customer;
// console.log(customerName, customerCity);



//5. Create an object teacher with properties name, subject, and experience. Use destructuring to rename them as teacherName, subjectName, and yearsOfExperience. Display the renamed variables.

// let teacher = {
//     name : "dkjebk",
//     subject : "kewkw",
//     experience : 26
// };
// let {name : teacherName, subject : subjectName, experience : yearsOfExperience} = teacher;
// console.log(teacherName, subjectName, yearsOfExperience);



//6. Consider the following object:
// let laptop = {
//     brand: "Lenovo",
//     price: 65000,
//     processor: "Intel i7",
//     ram: "16GB"
// };
// Extract the properties using destructuring and rename them as laptopBrand, laptopPrice, cpu, and memory. Display the values.

// let laptop = {
//     brand: "Lenovo",
//     price: 65000,
//     processor: "Intel i7",
//     ram: "16GB"
// };
// let {brand : laptopBrand, price : laptopPrice, processor : cpu, ram : memory} = laptop;
// console.log(laptopBrand, laptopPrice, cpu, memory);



//7. Create two objects student and teacher. Both objects should contain a property named name. Use destructuring to extract their names into different variables (studentName and teacherName) and display both names.

// let student = {
//     name : "kwdbciuw"
// };
// let teacher = {
//     name : "ehdiun"
// };
// let {name : studentName} = student;
// let {name : teacherName} = teacher;
// console.log(studentName, teacherName);
