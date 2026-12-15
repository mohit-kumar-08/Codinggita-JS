//1. What is variable swapping? How can we swap two variables using array destructuring without using a third variable?

// Variable swapping is the process of swapping the values of two different variables.



//2. Predict the output:
// let x = 50;
// let y = 100;
// [x, y] = [y, x];
// console.log(x);
// console.log(y);

// 100
// 50



//3. Find and correct the error in the following code to swap the values of a and b:
// let a = 15;
// let b = 25;
// [a, b] = [a, b];
// console.log(a, b);

// let a = 15;
// let b = 25;
// [a, b] = [b, a];
// console.log(a, b);



//4. Create two variables firstName and lastName. Swap their values using destructuring and display the updated values.

// let firstName = "Mohit";
// let lastName = "Kumar";
// [firstName, lastName] = [lastName, firstName];
// console.log(firstName, lastName);



//5. Given three variables a, b, and c, rotate their values using destructuring.

// let a = 10;
// let b = 20;
// let c = 30;
// [a, b, c] = [c, a, b];
// console.log(a, b, c);



//6. Consider the following code:
// let x = 5;
// let y = 10;
// let z = 15;
// Swap the values of x and z without changing the value of y. Do not use a third variable.

// let x = 5;
// let y = 10;
// let z = 15;
// [x, z] = [z, x];
// console.log(x, y, z);



//7. Create a JavaScript program with three variables storing the scores of three players. Rotate their scores so that:
// Player 1 gets Player 3's score.
// Player 2 gets Player 1's score.
// Player 3 gets Player 2's score.
// Use destructuring and display the updated scores.

// let player1Score = 10;
// let player2Score = 15;
// let player3Score = 20;
// [player1Score, player2Score, player3Score] = [player3Score, player1Score, player2Score];
// console.log(player1Score, player2Score, player3Score);
