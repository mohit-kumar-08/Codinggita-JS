//1. From this object:
// let student = { name: "Arjun", age: 19, branch: "CSE" }
// Extract the name into a variable and put the remaining properties into a new object called details.

// let student = { name: "Arjun", age: 19, branch: "CSE" }
// let {name, ...details} = student;
// console.log(name, details);



//2. Given:
// let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }
// Extract title and price into separate variables and collect the rest of the properties into an object called info.

// let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }
// let {title, price, ...info} = product;
// console.log(title, price, info);



//3. Start with this object:
// let user = { name: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }
// Extract name and skills. Put everything else into a new object called profile. Then create a function that accepts any number of additional skills using rest and returns a new skills array that combines the original skills with the new ones.

let user = { name: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }
let {name, skills, ...profile} = user;
function skillArrayCreator(...skill) {
    console.log([...skills, ...skill])
};
skillArrayCreator("Python", "DOM", "Figma");
