//1. Create an array of three numbers. Assign it to a second variable. Add a new number using the second variable and print both arrays. Write one sentence stating what this proves about arrays.

// let arr1 = [10, 20, 30];
// let arr2 = arr1;
// arr2.push(40);
// console.log(arr1);
// console.log(arr2);
//This proves that arrays only copy reference of the data and not copy the data.



//2. Create an array and a second reference to it. Change the value at index 0 through the second reference. Print the original array and explain why the change appears there.

// let arr1 = [10, 20, 30, 40, 50];
// let arr2 = arr1;
// arr2[0] = 0;
// console.log(arr1)
//The changes appeared because arrays only copy reference of the data and not copy the data.



//3. Start with an array. Create a second variable by assignment. Use push on one variable and pop on the other. Print the final array from both variables and state how many arrays actually exist in memory.

// let arr1 = [10, 20, 30, 40, 50];
// let arr2 = arr1;
// arr1.push();
// arr2.pop();
// console.log(arr1);
// console.log(arr2);
// 1 array actually exist in memory.



//4. Create two variables that point to the same array. Modify the array using both variables in different ways (index change and adding an element). Print the array once at the end and confirm all changes are present.

// let arr1 = [10, 20, 30, 40, 50];
// let arr2 = arr1;
// arr1.push(20);
// arr2[3] = 100;
// console.log(arr2);
