//1. Guess the output of the following code:
// const numbers = [10, 20, 30, 40];

// numbers.forEach(num => {
//     console.log(num);
// });

// 10
// 20
// 30
// 40



//2. Debug the following code:
// const numbers = [5, 10, 15];
// numbers.forEach(num {
//     console.log(num * 2);
// });

// const numbers = [5, 10, 15];
// numbers.forEach(num => {
//     console.log(num * 2);
// });



//3. What is the purpose of the forEach() method? Does it return a new array?
// forEach() is used to execute a function for every element of an array.. No, it dosen't return a new array.



//4. Write a program using forEach() to print each element of the following array:
// const fruits = ["Apple", "Banana", "Mango"];

// const fruits = ["Apple", "Banana", "Mango"];
// fruits.forEach(fruit => {
//     console.log(fruit)
// });



//5. Use forEach() to print the square of every number in the array [2, 4, 6, 8].

// let arr = [2, 4, 6, 8];
// arr.forEach(num => {
//     console.log(num**2)
// })



//6. Given the following array of students:
// const students = [
//     { name: "Jenil", marks: 85 },
//     { name: "Krishna", marks: 92 },
//     { name: "Arjun", marks: 78 },
//     { name: "Rahul", marks: 95 }
// ];
// Use forEach() to print each student’s name along with their marks in this format:
// Jenil scored 85 marks

// const students = [
//     { name: "Jenil", marks: 85 },
//     { name: "Krishna", marks: 92 },
//     { name: "Arjun", marks: 78 },
//     { name: "Rahul", marks: 95 }
// ];
// students.forEach(student => {
//     console.log(`${student.name} scored ${student.marks} marks`)
// });



//7. Given the following cart data:
// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 }
//     ]
// };
// Use forEach() to print the total price of each product (price × /quantity).

// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 }
//     ]
// };
// cart.items.forEach(item => {
//     console.log(item.price * item.quantity)
// });
