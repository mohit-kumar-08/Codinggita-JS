//1. Create a number variable and assign it to a second variable. Change the value of the second variable and print both. Write one sentence explaining why the first variable did not change.

// let number1 = 13;
// let number2 = number1;
// number2 = 17;
// console.log(number1, number2)
// The first vriable did not change as it's datatype is number which is a primitive datatype, so variable `number2` will copy the value of `number1` and not it's reference.



//2. Take a string variable, assign it to another variable, then completely replace the value of the second variable with a different string. Print both variables and state whether they still share the same value or not.

// let string1 = "Mohit";
// let string2 = string1;
// string2 = "Shisui";
// console.log(string1, string2)
// `string1` and `string2` will not share the same value



//3. Create a boolean variable set to true. Assign it to a second variable and then set the second variable to false. Print both variables and explain in one line what this tells you about how primitive values are stored.

// let isStudent = true;
// let isAdult = isStudent;
// isAdult = false;
// console.log(isStudent, isAdult)
// Primitive values are stored by copying the data of the variables.



//4. Write a short program that shows a primitive value being copied and then modified independently. After the code, write two lines describing the difference between storing a value and storing a reference.

// let number1 = 13;
// let number2 = number1;
// number2 = 17;
// in storing a value, changing the data of one variable dosen't change the data of other variables.
// in storing a reference, changing the data of one variable also change the data of other variables.
