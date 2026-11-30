//1. Create an object with a method that prints a simple message.

// let student = {
//     name : "Mohit",
//     greet : function() {
//         return "Hello " + this.name
//     }
// };
// console.log(student.greet());



//2. Create an object with a method that uses this to access the object’s name.

// let student = {
//     name : "Mohit",
//     age : 17,
//     greet : function() {
//         return "Hello " + this.name
//     }
// };
// console.log(student.greet());



//3.  Create a student object with a method getDetails that returns name and marks using this.

// let student = {
//     name : "Mohit",
//     marks : 100,
//     getDetails : function() {
//         return this.name + " " + this.marks
//     }
// };
// console.log(student.getDetails());



//4. Write a method that checks whether a student has passed (marks >= 40) using this.

// let student = {
//     name : "Mohit",
//     marks : 100,
//     hasPassed : function() {
//         return this.marks >= 40
//     }
// };
// console.log(student.hasPassed());



//5. Create an object with two methods: one returns the full name and the other checks adult status using this.

// let student = {
//     firstname : "Mohit",
//     lastName : "Kumar",
//     age : 17,
//     fullname : function(){
//         return this.firstname + " " + this.lastName
//     },
//     adultStatus : function(){
//         return this.age >= 18
//     }
// };
