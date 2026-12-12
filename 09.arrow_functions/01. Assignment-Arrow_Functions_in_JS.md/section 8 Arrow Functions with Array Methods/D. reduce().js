//1. Guess the Output
// const fruits = ["Apple", "Banana", "Mango", "Apple", "Orange"];
// const result = fruits.reduce((acc, fruit) => {
//     return acc + fruit + " ";
// }, "");
// console.log(result);

// Apple Banana Mango Apple Orange



//2. Find and correct the error in the following code:
// const numbers = [5, 10, 15, 20];
// const total = numbers.reduce((sum, num) => {
//     sum + num;
// }, 0);
// console.log(total);

// const numbers = [5, 10, 15, 20];
// const total = numbers.reduce((sum, num) => {
//     return sum + num;
// }, 0);
// console.log(total);



//3. What is the purpose of the reduce() method? What does it return?

// reduce() method is used to reduce all elements of an array into a single value which it returns.



//4. Given the following string:
// const str = "CodingGita";
// Use the reduce() method to count the frequency of each character in the string.

// const str = "CodingGita";
// let splitedStr = str.split("")
// let result = splitedStr.reduce((char, char1) => {
//     char[char1] = (char[char1] || 0 ) + 1;
//     return char;
// }, {});
// console.log(result);



//5. Use reduce() to find the product of all numbers in the array [2, 3, 4, 5].

// let arr = [2, 3, 4, 5];
// let result = arr.reduce((product, num) => product * num, 1);
// console.log(result)



//6. Given the following cart data:
// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 },
//         { product: "Headphones", price: 2500, quantity: 1 }
//     ]
// };
// Use reduce() to calculate the total cost of the cart (price × quantity for each item).

// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 },
//         { product: "Headphones", price: 2500, quantity: 1 }
//     ]
// };
// let totalCost = cart.items.reduce((total, item) => (item.price * item.quantity) + total, 0)
// console.log(totalCost)



//7. Given the following movie data:
// const data = {
//     movies: [
//         { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
//         { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
//         { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
//         { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
//         { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
//     ]
// };
// Task: Use the reduce() method to group movies according to their year of release.

// const data = {
//     movies: [
//         { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
//         { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
//         { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
//         { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
//         { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
//     ]
// };
// let result = data.movies.reduce((year, movie) => {
//     if (movie.yearOfRelease in year) {
//         year[Number(movie.yearOfRelease)] += `, ${movie.name}`
//     } else {
//         year[Number(movie.yearOfRelease)] = movie.name
//     }
//     return year
// }, {});
// console.log(result);
