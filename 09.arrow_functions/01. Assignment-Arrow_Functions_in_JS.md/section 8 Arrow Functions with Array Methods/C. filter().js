//1. Guess the output of the following code:
// const numbers = [10, 15, 20, 25, 30];
// const result = numbers.filter(num => num >= 20);
// console.log(result);

// [ 20, 25, 30 ]



//2. Debug the following code:
// const numbers = [5, 12, 18, 7, 25];
// const result = numbers.filter(num => {
//     num > 10;
// });
// console.log(result);

// const numbers = [5, 12, 18, 7, 25];
// const result = numbers.filter(num => {
//     return num > 10;
// });
// console.log(result);



//3. What is the purpose of the filter() method? What does it return?

// filter() method is used to to get only the elements of the array which satisfy a condition. It returns an array.



//4. Write a program using filter() to get all even numbers from the array [11, 14, 17, 20, 23, 26].

// let arr = [11, 14, 17, 20, 23, 26];
// let filteredArray = arr.filter(number => number % 2 == 0);
// console.log(filteredArray)



//5. Use filter() to select only those students who scored more than 80 from the following array:
// const marks = [75, 88, 92, 60, 85, 70];

// const marks = [75, 88, 92, 60, 85, 70];
// let filteredMarks = marks.filter(mark => mark > 80);
// console.log(filteredMarks)



//6. Given the following array of movies:
// const movies = [
//     { title: "Inception", rating: 8.8 },
//     { title: "Interstellar", rating: 8.6 },
//     { title: "The Dark Knight", rating: 9.0 },
//     { title: "Tenet", rating: 7.5 }
// ];

// const movies = [
//     { title: "Inception", rating: 8.8 },
//     { title: "Interstellar", rating: 8.6 },
//     { title: "The Dark Knight", rating: 9.0 },
//     { title: "Tenet", rating: 7.5 }
// ];
// let filteredMovies = movies.filter(movie => movie.rating >= 8.5);
// console.log(filteredMovies);



//7. Given the following cart data:
// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 },
//         { product: "Headphones", price: 2500, quantity: 1 }
//     ]
// };

// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 },
//         { product: "Headphones", price: 2500, quantity: 1 }
//     ]
// };
// let filteresCart = cart.items.filter(item => (item.price * item.quantity) > 2000);
// console.log(filteresCart)
