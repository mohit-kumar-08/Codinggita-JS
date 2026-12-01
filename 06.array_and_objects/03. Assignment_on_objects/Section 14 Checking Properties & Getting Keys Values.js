//1. Check whether a property named "age" exists in an object using the in operator.

// let student = {
//     name : "Mohit",
//     age : 17
// };
// console.log("age" in student);



//2. Use Object.keys() to print all keys of an object.

// let student = {
//     name : "Mohit",
//     age : 17,
//     course : "B.Tech"
// };
// console.log(Object.keys(student));



//3. Use Object.values() and Object.entries() on the same object and print both results.

// let student = {
//     name : "Mohit",
//     age : 17,
//     course : "B.Tech"
// };
// console.log(Object.values(student));
// console.log(Object.entries(student));



//4. Write code that prints the value of a property only if it exists, otherwise prints “Not found”.

let student = {
    name : "Mohit",
    age : 17
}
if (student.name) {
    console.log("Found")
} else {
    console.log("Not found")
};



//5. Create an object and write a program that prints the number of properties it has using Object.keys().

// let student = {
//     name : "Mohit",
//     age : 17,
//     course : "B.Tech"
// };
// console.log(Object.keys(student).length);
