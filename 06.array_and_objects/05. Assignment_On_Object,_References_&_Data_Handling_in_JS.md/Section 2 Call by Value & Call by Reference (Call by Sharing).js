//1. Write a function updateNumber that takes a number and sets it to 100 inside the function. Call the function with a variable and print the variable after calling.

// function updateNumber(n) {
//     n = 100
//     return n
// };
// let number = 17;
// updateNumber(number);
// console.log(number)



//2. Write a function updateStudent that takes a student object and changes its marks to 95. Call the function and print the original object.

// function updateStudent(student) {
//     student.marks = 95
//     return student
// };
// let student = {
//     name : "Mohit",
//     marks : 100
// };
// updateStudent(student);
// console.log(student)



//3. Create a function that receives an array and adds a new element "JavaScript" to it. Call the function and print the original array.

// function arrayAdder(arr) {
//     arr.push("JavaScript")
// };
// let arr = ["HTML", "CSS"];
// arrayAdder(arr);
// console.log(arr);



//4. Write a function that receives an object and tries to reassign a completely new object to the parameter. Check whether the original variable changes or not.



// function objChanger(obj) {
//     obj = {
//         name : "NaN",
//         age : "NaN"
//     }
//     return obj
// };
// let student = {
//     name : "Mohit",
//     marks : 100
// };
// objChanger(student);
// console.log(student)



//5. Predict the output:
// function change(x) {
//     x = 200;
// }
// var num = 50;
// change(num);
// console.log(num);

//50



//6. Predict the output:
// function update(obj) {
//     obj.city = "Delhi";
// }
// var person = { city: "Jaipur" };
// update(person);
// console.log(person.city);

// Delhi



//7. Why do we say that JavaScript has only “Call by Value” even when working with objects? What is meant by Call by Sharing?

// We say that JavaScript has only "Call by Value" even when working with objects because, for objects, value of reference is copied. This is called Call by Sharing.
