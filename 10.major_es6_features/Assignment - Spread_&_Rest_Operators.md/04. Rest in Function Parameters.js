//1. Write a function sumAll(...numbers) that accepts any number of arguments and returns their total sum.

// function sumAll(...numbers) {
//     console.log(numbers.reduce((total, num) => {
//         return total + num
//     }, 0));
// };
// sumAll(10, 20, 30);



//2. Create a function showDetails(firstName, ...otherInfo) that prints the first name separately and the remaining values as an array.

// function showDetails(firstName, ...otherInfo) {
//     console.log(firstName)
//     console.log(otherInfo)
// };
// showDetails("Mohit", "CSE", "Student", 100)



//3. Write a function calculateAverage(...marks) that takes any number of marks, calculates their average, and returns it. If no marks are passed, return 0. Also handle the case where only one mark is given.

// function calculateAverage(...marks) {
//     console.log(marks.reduce((total, num) => {
//         return total + num
//     }, 0) / marks.length)
// }
// calculateAverage(10, 20, 30)
