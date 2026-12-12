//1. What will be the output of the following code?
// try {
//   throw "Invalid input";
// } catch (error) {
//   console.log("Caught:", error);
// }

// Caught: Invalid input



//2. What is the purpose of the throw keyword? When should a programmer create and throw their own errors?

// throw keyword is used to create and stop with your own error.
// user should create their own error to identify the bugs in code more easily.



//3. Write a program that converts the string "ABC" using parseInt. If the result is NaN, throw “Invalid marks” and catch it to print the message.

// try {
//     if (parseInt("ABC") == NaN) {
//         console.log(name)
//     }
//     throw "Invalid marks"
// } catch (error) {
//     console.log(error)
// }



//4. Create a function divide(a, b) that throws “Cannot divide by zero” when b is 0. Call it with values 10 and 0 inside try...catch and print the error.

// function divide(a, b) {
//     try {
//         if (b == 0) {
//             throw "Cannot divide by zero"
//         }
//     } catch (error) {
//         console.log(error)
//     }
//     return a / b
// }
// console.log(divide(10, 0))



//5. Write a function checkAge(age) that throws a suitable message if age is less than 0 or greater than 120. Test it with the values -5 and 150 using try...catch and show both error messages.

function checkAge(age) {
    if (age < 0 || age > 120) {
        throw "Invalid age"
    }
}

try {
    checkAge(-5)
} catch (error) {
    console.log(error)
}

try {
    checkAge(150)
} catch (error) {
    console.log(error)
}
