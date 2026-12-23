//Q1. Debug the code & Guess the output
// class Laptop {
//     constructor(brand, ram) {
//         brand = brand;
//         ram = ram;
//     }
//     showSpecs() {
//         console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
//     }
// }
// const l1 = Laptop("HP", 16);
// l1.showSpecs();

// class Laptop {
//     constructor(brand, ram) {
//         this.brand = brand;
//         this.ram = ram;
//     }
//     showSpecs() {
//         console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
//     }
// }
// const l1 = new Laptop("HP", 16);
// l1.showSpecs();
// Brand: HP, RAM: 16GB



//Q2. Debug the code & Guess the output
// class Temperature {
//     constructor(celsius) {
//         this.celsius = celsius;
//     }
//     toFahrenheit {
//         return (this.celsius * 9/5) + 32;
//     }
// }
// const t = new Temperature(25);
// console.log(t.toFahrenheit());

// class Temperature {
//     constructor(celsius) {
//         this.celsius = celsius;
//     }
//     toFahrenheit() {
//         return (this.celsius * 9/5) + 32;
//     }
// }
// const t = new Temperature(25);
// console.log(t.toFahrenheit());
// 77



//Q3. Theoretical
// What is the difference between a class declaration and creating objects from it? Explain the role of the constructor and why methods defined inside a class are shared among all instances.

// Class declaration is used to create a blueprint of an object so that multiple object can be created by it whereas, objects are created but other objects can't be created by it. constructor is used to initialize properties of the object. Methods defines inside a class are shared among all instances because of a property called inheritance.



//Q4. Practical
// Create a class MovieTicket with properties movieName, seatNumber, and price. Add a method printTicket() that displays all details. Create three ticket objects and print their information.

// class MovieTicket {
//     constructor(movieName, seatNumber, price) {
//         this.movieName = movieName,
//         this.seatNumber = seatNumber,
//         this.price = price
//     }
//     printTicket() {
//         return `The ticket with seat number ${this.seatNumber} of movie ${this.movieName} is of Rs.${this.price}`
//     }
// };
// let t1 = new MovieTicket("Scarlet", "S01", 50000);
// let t2 = new MovieTicket("Infinity Castle", "S92", 60000);
// let t3 = new MovieTicket("Weathering with You", "S32", 24000);
// console.log(t1.printTicket())
// console.log(t2.printTicket())
// console.log(t3.printTicket())



//Q5. Practical
// Create a class WaterBottle with properties brand and capacityInLitres. Add a method isReusable() that returns true if capacity is greater than 1 litre, otherwise false. Create two objects and display the result of the method for each.

// class WaterBottle {
//     constructor(brand, capicityInLitres) {
//         this.brand = brand,
//         this.capicityInLitres = capicityInLitres
//     }
//     isResuable() {
//         if (this.capicityInLitres > 1) {
//             return true
//         } else {
//             return false
//         }
//     }
// }
// let bottle1 = new WaterBottle("Bisleri", 1);
// let bottle2 = new WaterBottle("Milton", 2);
// console.log(bottle1.isResuable());
// console.log(bottle2.isResuable());
