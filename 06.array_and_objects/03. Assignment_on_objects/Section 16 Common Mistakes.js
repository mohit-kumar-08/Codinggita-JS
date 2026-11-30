//1. Show the wrong and correct way of accessing a property when the key is stored in a variable.

// let student = {
//     name : "Mohit",
//     age : 17
// };
// let key = "name"
// console.log(student.key)       //Incorrect Way
// console.log(student[key])      //Correct Way



//2. Create an object that has a property with a space in its key and access it correctly.

// let student = {
//     "full name" : "Mohit Kumar",
//     age : 17
// };
// console.log(student["full name"]);



//3. Explain why we should not depend on the order of properties in an object. Give a short example.

// We should not depend on the order of properties in an object because we access properties of an object by their key's and not by their index.



//4. Write code that incorrectly uses this and then correct it.

// let student = {                         //Incorrect Code
//     name : "Mohit",
//     age : 17,
//     greet : function() {
//         return "Hello " + student.name
//     }
// }

// let student = {                          //Correct Code
//     name : "Mohit",
//     age : 17,
//     greet : function() {
//         return "Hello " + this.name
//     }
// }



//5. Identify and fix three common mistakes in a given incorrect object-related code snippet (you can create the incorrect code yourself).


// let student = {                             //Incorrect Code
//     full name : "Mohit Kumar",
//     age : 17
//     greet : function() {
//         return "Hello " + student.full name
//     }
// }

// let student = {                             //Correct Code
//     "full name" : "Mohit Kumar",
//     age : 17,
//     greet : function() {
//         return "Hello " + student["full name"]
//     }
// }
