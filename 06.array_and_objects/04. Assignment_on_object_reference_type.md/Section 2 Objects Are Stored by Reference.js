//1. Create an object that stores a student’s name and age. Assign the object to a second variable. Print both variables. Then write one sentence explaining what each variable actually holds in memory.

// let student1 = {
//     name : "Mohit",
//     age : 17
// };
// let student2 = student1;
// console.log(student1, student2);
// `student1` stores the data in memory whereas, `student2` stores the referemce of the data in momory.



//2. Create an object with three properties. Assign it to two more variables so that three variables point to the same object. Change one property using the third variable and print the object using the first variable. Explain why the change is visible.

// let student1 = {
//     name :"Mohit",
//     age : 17,
//     course : "CSE"
// };
// let student2 = student1;
// let student3 = student1;
// student3.name = "NA";
// console.log(student1);
//The change is visible because object is a non-primitive datatype, so `student2` and `student3` only store the reference of the data. So change in any variable will be visible in all variables.



//3. Draw (or clearly describe in text) the memory situation after this code runs:
// var student = { name: "Vikram", age: 19 };
// var temp = student;
// Show what lives in the variable and what lives in the actual memory location.

//Reference of the data lives in the variables whereas the data lives in the actual memory.



//4. Create an object and three different variables that all refer to it. Change different properties through different variables and print the final state of the object from any one of the variables.

// let student1 = {
//     name :"Mohit",
//     age : 17,
//     course : "CSE"
// };
// let student2 = student1;
// let student3 = student1;
// student3.name = "NA";
// console.log(student1);
