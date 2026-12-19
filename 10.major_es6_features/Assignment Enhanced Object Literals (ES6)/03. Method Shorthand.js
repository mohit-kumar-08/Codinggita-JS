//Q1. Create a calculator object with two properties, a and b. Add a method add() that prints their sum using method shorthand.

// let calculator = {
//     a : 10,
//     b : 20,
//     add() {
//         return a + b
//     }
// };



//Q2. Create a student object with name, age, and marks. Add the following methods using method shorthand:
// showDetails() – prints student details.
// checkResult() – prints "Pass" if marks are greater than or equal to 40, otherwise prints "Fail".

// let student = {
//     name : "Mohit",
//     age : 17,
//     marks : 100,
//     showDetails() {
//         console.log(this.name)
//         console.log(this.age)
//         console.log(this.marks)
//     },
//     checkResult() {
//         console.log(this.marks >= 40 ? "Pass" : "Fail")
//     }
// }



// Q3. Create a bankAccount object with the following properties:
// accountHolder
// balance
// accountNumber
// Add the following methods using method shorthand:
// deposit(amount) – adds money to the balance.
// withdraw(amount) – subtracts money if sufficient balance is available.
// checkBalance() – displays the current balance.
// transfer(amount, anotherAccount) – transfers money to another account if sufficient balance is available.
// Use this to access and update object properties.

// let bankAccount = {
//     accountHolder : "MOHIT KUMAR",
//     balance : 12900000000000000000000000,
//     accountNumber : 92832874827391,
//     deposit(amount) {
//         this.balance += amount
//     },
//     withdraw(amount) {
//         this.balance -= amount
//     },
//     checkBalance() {
//         console.log(this.balance)
//     },
//     transfer(amount, anotherAccount) {
//         this.balance >= amount ? this.balance -= amount : console.log("not sufficient balance")
//     }
// };
