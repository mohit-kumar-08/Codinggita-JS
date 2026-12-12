//1. Guess the output of the following code:
// const getStudent = () => ({
    // name: "Rahul",
    // age: 20
// });
// console.log(getStudent());

// { name: 'Rahul', age: 20 }



//2. Debug the following code:
// const getStudent = () => {
//     name: "Rahul",
//     age: 20
// };
// console.log(getStudent());

// const getStudent = () => ({
//     name: "Rahul",
//     age: 20
// });
// console.log(getStudent());



//3. Why do we need to wrap an object in parentheses () when using implicit return in an arrow function?

// we need to wrap an object in parantheses when using inplicit return in an arrow function because javascript treats {} as function body instead of an object to return.



//4. Write an arrow function named createBook that returns an object containing title and author properties.

// let createBook = (title, author) => ({
//     title : title,
//     author : author
// });



//5. Convert the following function into an arrow function that returns an object using implicit return:
// function getUser() {
//     return {
//         id: 101,
//         name: "Krishna"
//     };
// }

// let getUser = () => ({
//     id : 101,
//     name : "Krishna"
// })
