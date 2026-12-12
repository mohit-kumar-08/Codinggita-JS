//1. What should be the first thing a programmer does when an error appears in the console?

// read the error from the console



//2. Write the five steps of a good debugging strategy in the correct order and explain why each step is important.

// Put risky code inside try...catch
// Give clear messages when using throw
// Never leave an empty catch block
// Use console.log(), console.error(), and console.warn()
// Always read the error message carefully



//3. Take the following broken code and fix it by following a clear debugging approach. Write the corrected version:
// console.log(totalMarks);

// let totalMarks = 100;
// console.log(totalMarks)



//4. Write a marks validation program. If marks are less than 0 or greater than 100, throw a clear error. Use try...catch and make sure the catch block shows a useful message.

// marks = 100
// try {
//     if (marks < 0 || marks > 100) {
//         throw "Please enter valid marks"
//     }
// } catch (error) {
//     console.log(error)
// };



//5. Write a complete program that checks age. If age is invalid (less than 16 or greater than 60), throw an error, display it using console.error(), and always print “Process finished” using finally.

// let age = 17;
// try {
//     if (age < 16 || age > 60) {
//         throw "Please enter valid age"
//     }
// } catch (error) {
//     console.log(error)
// };
