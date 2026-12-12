//1. Guess the output of the following code:
// const numbers = [1, 2, 3, 4];
// const squares = numbers.map(num => num * num);
// console.log(squares);

// [1, 4, 9, 16]



//2. Debug the following code:
// const numbers = [10, 20, 30];
// const result = numbers.map(num => {
//     num + 5;
// });
// console.log(result);

// const numbers = [10, 20, 30];
// const result = numbers.map(num => num + 5);
// console.log(result);



//3. What is the difference between map() and forEach()?

// map() creates a new array whereas, forEach() does not create a new array.



//4. Write a program using map() to create a new array where each number in [5, 10, 15, 20] is increased by 10.

// let arr = [5, 10, 15, 20];
// let newArr = arr.map(num => num + 10)
// console.log(newArr)



//5. Use map() to convert the array of names ["rahul", "krishna", "arjun"] into an array of uppercase names.

// let names = ["rahul", "krishna", "arjun"];
// let upperNames = names.map(name => name.toUpperCase())
// console.log(upperNames);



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
// let upperMoviesTitles = movies.map(movie => movie.title.toUpperCase());
// console.log(upperMoviesTitles);



//7. Given the following array of students:
// const students = [
//     { name: "Jenil", marks: 85 },
//     { name: "Krishna", marks: 92 },
//     { name: "Arjun", marks: 78 },
//     { name: "Rahul", marks: 95 }
// ];
// Use map() to create a new array of objects where each student gets 5 bonus marks. The new objects should contain name and updatedMarks.

// const students = [
//     { name: "Jenil", marks: 85 },
//     { name: "Krishna", marks: 92 },
//     { name: "Arjun", marks: 78 },
//     { name: "Rahul", marks: 95 }
// ];
// let bonusStudents = students.map(student => {
//     return {name: student.name, marks : student.marks + 5}
// });
// console.log(bonusStudents);
