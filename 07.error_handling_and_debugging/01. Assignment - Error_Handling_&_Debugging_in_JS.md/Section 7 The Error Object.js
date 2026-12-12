//1. What will be the output of this code?
// try {
//   console.log(x);
// } catch (e) {
//   console.log(e.name);
//   console.log(e.message);
// }

// ReferenceError
// x is not defined



//2. What information does the Error object give us? Name its main properties and explain what each property tells us.

// Error object give us information like error name, message and location.
// main properties of error objects are:- 
// error.name => Error type
// error.message => Error message
// error.stack => location of error



//3. Write a try...catch block that causes any error. Print both error.name and error.message clearly.

// try {
//     console.log(name)
// } catch (error) {
//     console.log(error.name)
//     console.log(error.message)
// };



//4. Cause a RangeError using .toFixed(200). Catch it and print the error name and the error message.

// try {
//     console.log((10/9).toFixed(200))
// } catch (error) {
//     console.log(error.name)
//     console.log(error.message)
// }



//5. Write two separate try...catch blocks — one that causes a ReferenceError and one that causes a TypeError. Print the error name and message for both so the difference is clear.

// try {
//     console.log(name)
// } catch (error) {
//     console.log(error.name)
//     console.log(error.message)
// };

// try {
//     let name = null
//     console.log(name.id)
// } catch (error) {
//     console.log(error.name)
//     console.log(error.message)
// }
