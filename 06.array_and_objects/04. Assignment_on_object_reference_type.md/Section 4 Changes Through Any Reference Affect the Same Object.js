//1. Create an object and two references to it. Change the name property through the first reference and the marks property through the second reference. Print the object once and confirm both changes are present.

// let student = {
//     name : "Mohit",
//     marks : 100
// };
// let student1 = student
// let student2 = student;
// student1.name = "NA";
// student2.marks = "NA";
// console.log(student);



//2. Start with this code and complete it so that both variables end up showing the updated values:
// var s1 = { name: "Arvind", marks: 78 };
// var s2 = s1;
// Then change two different properties using the two different variables and print the final object.

// var s1 = { name: "Arvind", marks: 78 };
// var s2 = s1;
// s1.name = "Mohit";
// s2.marks = 100;
// console.log(s1);



//3. Create three variables that all refer to the same student object. Update the name using the first variable, the course using the second variable, and the marks using the third variable. Print the object from any variable to show the combined result.

// let student1 = {
//     name : "Mohit",
//     course : "CSE",
//     marks : 100
// };
// let student2 = student1;
// let student3 = student1;
// student1.name  = "NA";
// student2.course = "NA";
// student3.marks = "NA";
// console.log(student1);



//4. Create an object, make a second reference, and then change a property through the second reference. Immediately after that, re-assign a brand new object to the second reference. Print both variables and explain which changes affected the original object.

// let student = {
//     name : "Mohit",
//     age : 17
// };
// let student1 = student;
// student1.name = "NA";
// student1 = {
//     name : "Mohit",
//     age : 17,
//     course : "CSE"
// };
// console.log(student)
// console.log(student1)
//The changes we did before assigning a new object to the variable did changes to the oiginal object.
