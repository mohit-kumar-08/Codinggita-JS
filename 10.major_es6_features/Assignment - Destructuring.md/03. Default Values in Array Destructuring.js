//1. What are default values in array destructuring? When are they used?

// default vaues are the values we provide so that if a variable dosen't get any value then instead of undefined, it can get the value we provided.



//2. Predict the output:
// let employee = ["Amit"];
// let [name, department = "IT"] = employee;
// console.log(name);
// console.log(department);

// Amit
// IT



//3. Find and correct the mistake in the following code:
// let product = ["Mobile"];
// let [name, price = 15000] = product;
// console.log(name);
// console.log(price);

// let product = ["Mobile"];
// let [name, price = 15000] = product;
// console.log(name);
// console.log(price);



//4. Create an array containing only a person's name and use destructuring to extract their name, age, and city. Set default values of 20 for age and "Surat" for city.

// let person = ["Mohit"];
// let [name, age = 20, city = "Surat"] = person;
// console.group(name, age, city);



//5. Given the following array, use destructuring with default values for missing elements:
// let laptop = ["HP", 55000];
// Extract brand, price, RAM and storage.
// Default RAM = "8GB"
// Default storage = "512GB"

// let laptop = ["HP", 55000];
// let [brand, price, RAM = "8GB", storage = "512GB"] = laptop;
// console.log(brand, price, RAM, storage);



//6. Predict the output and explain why the default value is used only for the missing element:
// let data = ["JavaScript", undefined, null];
// let [language, version = "ES6", category = "Programming"] = data;
// console.log(language);
// console.log(version);
// console.log(category);

// JavaScript
// ES6
// Programming
// undefined is consider as empty that's why default value is showed instead of undefined.



//7. Create an array containing a student's name and marks. Use destructuring to extract the name, marks, and grade. If the grade is missing, assign "Not Assigned" as the default value. Display all three values.

// let student = ['Mohit', 100];
// let [name, marks, grade = "Not Assigned"] = student;
// console.log(name, marks, grade);
