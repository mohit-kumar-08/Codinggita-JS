//1. Create a student object with name and marks. Manually create a second independent object by copying each property one by one. Change the marks in the second object and print both objects to prove they are separate.

// let student1 = {
//     name : "Mohit",
//     marks : 100
// };
// let student2 = {
//     name : "Mohit",
//     marks : 100
// };
// student2.marks = "NA";
// console.log(student1);
// console.log(student2);



//2. Write code that creates an object and then builds a true independent copy without using the assignment operator. After creating the copy, change two properties in the copy and show that the original object stays the same.

// let student1 = {
//     name : "Mohit",
//     age : 17
// };
// let student2 = {
//     name : "Mohit",
//     age : 17
// };
// console.log(student1);
// console.log(student2);



//3. Create an object. First make a reference copy using = and show that changing it affects the original. Then create a manual independent copy of the same original object and show that changing the manual copy leaves the original untouched.

// let student1 = {
//     name : "Mohit",
//     age : 17
// };
// let student2 = student1;
// student2.name = "NA";
// console.log(student1);

// let student3 = {
//     name : "Mohit",
//     age : 17
// };
// student3.age = "NA";
// console.log(student1);



//4. Write a small function that receives an object and returns a new object with the same property values (manual copy). Call the function, change a property in the returned object, and prove the original object was not modified.

// let object1 = {
//     key1 : "value1",
//     key2 : "value2"
// };
// function objectClonner(object) {
//     let newObject = {}
//     for (let key in object) {
//         newObject[key] = object[key]
//     }
//     return newObject
// };
// object2 = objectClonner(object1);
// object2.key1 = "value100";
// console.log(object1);
// console.log(object2);
