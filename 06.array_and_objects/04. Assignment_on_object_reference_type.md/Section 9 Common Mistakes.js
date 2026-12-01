//1. Write code that makes the common mistake of assuming var a = b creates a new independent object. Then correct the same code by creating a true independent copy and show the difference in behavior.

// var a = [10, 20, 30, 40, 50];
// var b = a;
// b[2] = 100;
// console.log(a);       // Common Mistake

// var b = []
// for (let i in a) {
//     b.push(i)
// };
// b[1] = 500;
// console.log(a);       // Correct Method



//2. Create an array and assign it to a second variable. Modify the array through the second variable (this is the common mistake). Then create a correct independent copy of the original array by manually pushing each element into a new array and prove the two arrays are now separate.

// let arr1 = [10, 20, 30, 40, 50];
// let arr2 = arr1;            // Common Mistake

// var b = []
// for (let i in a) {
//     b.push(i)
// };
// b[1] = 500;
// console.log(a);       // Correct Method



//3. Create two different objects that happen to have the same property values. Compare them using === and print the result. Explain in one sentence why the comparison returns false.

// let object1 = {
//     name : "Mohit",
//     age : 17
// };
// let object2 = {
//     name : "Mohit",
//     age : 17
// };
// console.log(object1 === object2);
//strict comparison return false because the two object, even if having the same properties are stored in different memories.



//4. Write a function that receives an object and changes one of its properties. Call the function with a student object and then print the original object outside the function. Explain why the original object shows the change even though it was not returned from the function.

// function objectChanger(object) {
//     object.name = "NA"
// };
// let student = {
//     name : "Mohit",
//     age : 17
// };
// objectChanger(student);
// console.log(student);
// The original object shows the change even though it was not returned from the function because object is a reference type and store only the reference of the data.
