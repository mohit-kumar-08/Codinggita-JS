//Q1. Create a student object using:
// Property shorthand for name and age.
// Method shorthand for showDetails().
// Computed property name to store marks under the key "Maths".

// let name = "Mohit";
// let age = 17;
// let subject = "Maths";
// let student = {
//     name,
//     age,
//     showDetails() {
//         console.log(this.name, this.age)
//     },
//     [subject] : 100
// };



//Q2. Create a product object using:
// Property shorthand for name, price, and quantity.
// Method shorthand for calculateTotal() to calculate the total price.
// Computed property name to store the available stock count under a dynamically provided warehouse or store location.

// let name = "Realme buds 2";
// let price = 599;
// let quantity = 1;
// let address = "Jaipur"
// let product = {
//     name,
//     price,
//     quantity,
//     calculateTotal() {
//         return this.price * this.quantity
//     },
//     ["stock_" + address] : "Available"
// };



//Q3. Create a function createEmployee() that accepts name, age, department, salary, and joiningYear.
// Return an object containing:
// All input details using property shorthand.
// A computed property named experience_<joiningYear> storing the number of years of experience.
// A method showDetails() that prints all employee details using this.
// A method calculateBonus() that returns 10% of the annual salary.
// Use all three Enhanced Object Literal features together.

// function createEmployee(name, age, department, salary, joiningYear) {
//     return {
//         name, age, department, salary, joiningYear,
//         ["experience_" + joiningYear] : 2026 - joiningYear,
//         showDetails() {
//             console.log(this.name)
//             console.log(this.age)
//             console.log(this.department)
//             console.log(this.salary)
//             console.log(this.joiningYear)
//         },
//         calculateBonus() {
//             return (salary * 12) * 0.1
//         }
//     }
// };
