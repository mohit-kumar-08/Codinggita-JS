//1. Create an object with name and marks. Assign it to a second variable using =. Change the marks through the second variable and print both objects. Write one clear sentence stating whether a new object was created or not.

// let student1 = {
//     name : "Mohit",
//     marks : 100
// };
// let student2 = student1;
// student2.marks = "NA";
// console.log(student1)
// console.log(student2)
// No, a new object was not created.



//2. Write code that starts with one object and creates a second variable by simple assignment. Modify a property through the new variable. Then answer: How many objects exist in memory after the assignment?

// let student1 = {
//     name :"Mohit",
//     age : 17,
//     course : "CSE"
// };
// let student2 = student1;
// Only 1 object exists in the memory



//3. Create two variables that point to the same object through assignment. Re-assign a completely new object to the second variable. Print both variables and explain what happened to the original object.

// let student1 = {
//     name :"Mohit",
//     age : 17
// };
// let student2 = student1;
// student2 = {
//     name : "NA",
//     marks : "NA"
// };
// console.log(student1);
// console.log(student2);
// The original object remains same.



//4. Write a short comparison: show the result of assigning a number versus assigning an object. After both cases, state in one line what the assignment operator actually copies in each case.

// let number1 = 13;
// let number2 = number1;
//the assignment operator copy the data

// let student1 = {
//     name :"Mohit",
//     age : 17
// };
// let student2 = student1;
//the assignment operator copt the reference of the data
