//1. Create an object user with name: "Meera". Change the name to "Ananya" and print the object to show it is mutable.

// let user = {
//     name : "Meera"
// };
// user.name = "Ananya";
// console.log(user);



//2. Create an array colors = ["Red", "Blue"]. Add "Green" using push() and print the array.

// let colors = ["Red", "Blue"];
// colors.push("Green");
// console.log(colors);



//3. Create an object student with name and marks. Use Object.freeze() on it. Try to change the marks and add a new property city. Print the object.

// let student = {
//     name : "Mohit",
//     marks : 100
// };
// Object.freeze(student);
// student.marks = "NaN";
// student["city"] = "Jaipur";
// console.log(student);



//4. Create an array numbers = [10, 20, 30]. Freeze it using Object.freeze(). Try to push 40 and change the first element. Print the array.

// let numbers = [10, 20, 30];
// Object.freeze(numbers);
// numbers.push(40);
// numbers[0] = 1;
// console.log(numbers);



//5. Predict the output:
// var str = "Hello";
// str[0] = "h";
// console.log(str);

// Hello



//6. Predict the output:
// var book = { title: "JS" };
// Object.freeze(book);
// book.title = "JavaScript";
// book.pages = 300;
// console.log(book);

// {title : "JS"}



//7. What is the difference between mutable and immutable data? How can we make an object immutable in JavaScript?

// mutable data means it can be updated later whereas immutable data means we can't update it later.
