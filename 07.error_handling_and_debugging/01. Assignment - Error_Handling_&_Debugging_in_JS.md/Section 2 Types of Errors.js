//1. What will be the output of this code?
// let a = 10;
// let b = 20;
// let average = a + b / 2;
// console.log(average);

// 20



//2. Explain the difference between Syntax Error, Runtime Error, and Logical Error with one example of each.

// A Syntax Error happens when you write code with incorrect structure
// A Runtime Error happens when the code is written correctly but fails while the program is running.
// A Logical Error happens when the code runs without any error message, but gives the wrong result because of a mistake in logic.



//3. Write one program that produces a Syntax Error and one program that produces a ReferenceError. Run both and write the error messages.

// if 3 == 3 {
//     console.log(3)
// }
// console.log(a)



//4. Write a program that causes a TypeError using null and another program that causes a RangeError using .toFixed(). Show both error messages.

// let a = null
// console.log(a.name)

// let num = 1;
// console.log(num.toFixed(200));



//5. Write a loop that should print all elements of the array [10, 20, 30, 40] but has a logical mistake so the first element is skipped. Then correct the loop and show both the wrong and correct outputs.

// // let arr = [10, 20, 30, 40];

// for (let i = 1; i < arr.length; i++) {
//     console.log(arr[i])
// }


// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i])
// }
