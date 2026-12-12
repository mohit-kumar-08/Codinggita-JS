//1. What will be the output of this code?
// function test() {
//   try {
//     return "From try";
//   } finally {
//     console.log("Finally runs");
//   }
// }
// console.log(test());

// Finally runs
// From try



//2. Why do we use the finally block? Explain what happens when a return statement is used inside try or when an error is re-thrown in catch.

// we use finally bcause it runs always, whether there is an error or not.
// When a return statement is used inside try block, the finally block runs before the function actually returns.
// When an error is re-thrown in catch, finally runs before the error goes further.



//3. Write a function that returns a value from the try block and has a finally block that prints “Cleanup done”. Call the function and write the complete output order.

// function returner() {
//     try {
//         return "Hello"
//     } finally {
//         console.log("Cleanup done")
//     }
// }

// console.log(returner())



//4. Write a try...catch...finally where the catch block re-throws the error. Show that the finally block still executes and write the output order.

// try {
//     console.log(name)
// } catch (error) {
//     console.log(eror)
// } finally {
//     console.log("Finally block")
// }
// first try block, then finally block and then catch block



//5. Write a program that prints “Task started”, intentionally causes an error, catches it, and always prints “Task finished” using finally. Make sure the finally message appears in all cases.

// try {
//     console.log("Task started")
//     console.log(name)
// } catch (error) {
//     console.log("Error catched")
// } finally {
//     console.log("Task finished")
// }
