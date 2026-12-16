//1. Make a shallow copy of this object using spread:
// let student = { name: "Arjun", age: 19 }


// let student = { name: "Arjun", age: 19 }
// let studentCopy = {...student};
// console.log(studentCopy);



//2. Merge these two objects into one:
// let personal = { name: "Krishna", city: "Ahmedabad" }
// let academic = { branch: "CSE", year: 2 }

// let personal = { name: "Krishna", city: "Ahmedabad" }
// let academic = { branch: "CSE", year: 2 }
// let concattedObject = {...personal, ...academic};
// console.log(concattedObject);



//3. Start with this object:
// let user = { name: "Jenil", age: 20, city: "Surat" }
// Create a new object that keeps all existing properties, changes the age to 21, and adds a new property college: "CodingGita". Make sure the original object remains unchanged.

// let user = { name: "Jenil", age: 20, city: "Surat" }
// let newUser = {...user, age : 21, college : "CodingGita"};
// console.log(newUser)
