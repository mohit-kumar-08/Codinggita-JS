//Q1. Given the following variable, create an object where its value becomes the property value.

// const key = "marks";
// a = {[key] : 100}
// console.log(a)



//Q2. Given the following variables:
// Create a studentMarks object using computed property names to store the following marks:
// Maths: 90
// Science: 85
// English: 92

// const subject1 = "Maths";
// const subject2 = "Science";
// const subject3 = "English";
// let studentMarks = {
//     [subject1] : 90,
//     [subject2] : 85,
//     [subject3] : 92
// };



//Q3. Create a function createReport() that accepts studentName, year, and marks.
// The function should return an object containing:
// name – student name.
// year – examination year.
// A dynamic property named marks_<year> that stores the marks.
// A dynamic property named result_<year> that stores "Pass" or "Fail" (passing marks: 40).

// function createReport(studentName, year, marks) {
//     return {name : studentName,
//     year,
//     ["marks_" + year] : marks,
//     ["result_" + year] : marks >= 40 ? "Pass" : "Fail"
//     }
// };
