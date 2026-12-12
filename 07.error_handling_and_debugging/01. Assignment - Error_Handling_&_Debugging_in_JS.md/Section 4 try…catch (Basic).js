//1. What will be the output of the following code?
// try {
//   console.log(studentName);
//   console.log("This line will not run");
// } catch (error) {
//   console.log("Something went wrong");
// }
// console.log("Program continues");

// Something went wrong
// Program continues



//2. What is the purpose of try...catch? What happens to the remaining code inside the try block when an error occurs?

// try...catch lets you handle errors so the program does not stop completely.
// The remaining code in try block dosen't run.



//3. Write a try...catch block that tries to print an undeclared variable username. In the catch block, print “Username is not defined”.


// try {
//     console.log(name)
// } catch (error) {
//     console.log("Username is not defined")
// };



//4. Write a program that sets a variable to null and then tries to call a method on it. Handle the error with try...catch and print the error message using error.message.

// try {
//     let name = null;
//     console.log(name.id)
// } catch (error) {
//     console.log(error.message)
// }



//5. Write a program that uses parseInt("Hello"). If the result is NaN, handle it with try...catch and print “Please enter a valid number”. Also make sure the program continues after the error.

// try {
//     if (isNaN(parseInt("Hello"))) {
//         throw "Please enter a valid number"
//     }
// } catch (error) {
//     console.log(error)
// }
