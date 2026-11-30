//1. Create an array of three student objects and print the name of the first student.

// let students = [
//     {name : "sehiuhse", age : 27},
//     {name : "baufb", age : 27},
//     {name : "aiuhf", age : 18}
// ];
// console.log(students[0].name)



//2. Loop through an array of student objects and print name and marks of each.

// let students = [
//     {name : "sehiuhse", age : 27, marks : [83, 28, 36]},
//     {name : "baufb", age : 27, marks : [28, 63, 27]},
//     {name : "aiuhf", age : 18, marks : [26, 73, 27]}
// ];
// for (let i = 0; i < students.length; i++) {
//     console.log(students[i].name)
//     console.log(students[i].marks)
// };



//3. Create an array of product objects and print the names of all products.

// let products = [
//     {name : "kseuh", price : 271392},
//     {name : "useidj", price : 3276},
//     {name : "vbkdsks", price : 23652}
// ]
// for (let i = 0; i < products.length; i++) {
//     console.log(products[i].name)
// };



//4. From an array of student objects, find and print the student with the highest marks.

// let students = [
//     {name : "sehiuhse", age : 27, marks : 38},
//     {name : "baufb", age : 27, marks : 58},
//     {name : "aiuhf", age : 18, marks : 82}
// ];
// let maximumMarks = -Infinity;
// let maximumMarksStudent = "";
// for (let i = 0; i < students.length; i++) {
//     if (students[i].marks > maximumMarks) {
//         maximumMarks = students[i].marks
//         maximumMarksStudent = students[i].name
//     }
// };
// console.log(maximumMarksStudent);



//5. Create an array of five student objects and calculate the average marks of all students

// let students = [
//     {name : "sehiuhse", age : 27, marks : [83, 28, 36]},
//     {name : "baufb", age : 27, marks : [28, 63, 27]},
//     {name : "aiuhf", age : 18, marks : [26, 73, 27]},
//     {name : "aiuhf", age : 18, marks : [26, 83, 36]},
//     {name : "aiuhf", age : 18, marks : [93, 8, 65]}
// ];
// for (let i = 0; i , i < students.length; i++) {
//     let averageMarks = 0
//     for (let j = 0; j < students[i].marks.length; j++) {
//         averageMarks += students[i].marks[j];
//     }
//     console.log(averageMarks / 3)
// };
