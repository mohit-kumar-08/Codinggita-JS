//1. Create an object student with three properties. Use Object.keys() and print all property names.

// let student = {
//     name : "Mohit",
//     age : 17,
//     marks : 100
// };
// console.log(Object.keys(student));



//2. Create an object and use Object.values() to print all values.

// let student = {
//     name : "Mohit",
//     age : 17,
//     marks : 100
// };
// console.log(Object.values(student));



//3. Create an object and use Object.entries() to print all key-value pairs using a loop.

// let student = {
//     name : "Mohit",
//     age : 17,
//     marks : 100
// };
// console.log(Object.entries(student));



//4. Create two objects. Use Object.assign() to copy properties from both into a new empty object and print the result.

// let obj1 = {
//     name : "Mohit"
// };
// let obj2 = {
//     age : 17
// };
// let person = {}
// Object.assign(person, obj1, obj2);
// console.log(person);



//5. Predict the output:
// var car = {
//     brand: "Tata",
//     model: "Nexon",
//     info: function() {
//         console.log(this.brand + " " + this.model);
//     }
// };
// car.info();

// Output:- Tata Nexon



//6. Predict the output:
// var user = { name: "Rohan", age: 22 };
// console.log("name" in user);
// console.log("city" in user);

// true
// false



//7. What is the use of this keyword inside an object method? Explain with a small example.

// `this` keyword inside an object method is used to access the value of any key in that object.
