//Q1. Debug the code & Guess the output
// class Appliance {
//     constructor(name) {
//         this.name = name;
//     }
//     turnOn() {
//         console.log(`${this.name} is now ON`);
//     }
// }
// class Fan extends Appliance {
//     rotate() {
//         console.log(`${this.name} is rotating`);
//     }
// }
// const f = new Fan();
// f.turnOn();
// f.rotate();

// class Appliance {
//     constructor(name) {
//         this.name = name;
//     }
//     turnOn() {
//         console.log(`${this.name} is now ON`);
//     }
// }
// class Fan extends Appliance {
//     rotate() {
//         console.log(`${this.name} is rotating`);
//     }
// }
// const f = new Fan("Ceiling fan");
// f.turnOn();
// f.rotate();
//-----------------------------
// Ceiling fan is now ON
// Ceiling fan is rotating



//Q2. Debug the code & Guess the output
// class Instrument {
//     constructor(type) {
//         this.type = type;
//     }
// }
// class Guitar extends Instrument {
//     constructor(type) {
//         this.type = type;
//     }
//     play() {
//         console.log(`Playing the ${this.type}`);
//     }
// }
// const g = new Guitar("Acoustic");
// g.play();
// console.log(g.type);

// class Instrument {
//     constructor(type) {
//         this.type = type;
//     }
// }
// class Guitar extends Instrument {
//     play() {
//         console.log(`Playing the ${this.type}`);
//     }
// }
// const g = new Guitar("Acoustic");
// g.play();
// console.log(g.type);
//------------------------
// Playing the Acoustic
// Acoustic



//Q3. Theoretical
// Explain the concept of inheritance and the purpose of the extends keyword. How does a child class gain access to the properties and methods of its parent class?

// Inheritance means acquiring properties and methods of one class into another class. It uses the extends keyword to implement inheritance. 



// Q4. Practical
// Create a parent class Furniture with a method materialInfo() that prints “Made of wood”. Create a child class Chair that inherits from Furniture and adds a method hasArmrest(). Create an object of Chair and call both methods.

// class Furniture {
//     constructor(type, material) {
//         this.type = type,
//         this.material = material
//     }
//     materialInfo() {
//         return "Made of wood"
//     }
// };
// class Chair extends Furniture {
//     hasArmrest() {
//         return 'True'
//     }
// };
// let c1 = new Chair("Seater", "Wood");
// console.log(c1.materialInfo())
// console.log(c1.hasArmrest())



//Q5. Practical
// Create a parent class Account with properties username and email. Create a child class PremiumAccount that inherits from Account and adds a property subscriptionPlan. Create an object and demonstrate access to both parent and child members.

// class Account {
//     constructor(username, email) {
//         this.username = username,
//         this.email = email
//     }
// }
// class PremiumAccount extends Account {
//     constructor(username, email, subscriptionPlan) {
//         super(username, email)
//         this.subscriptionPlan = subscriptionPlan
//     }
// }
// let pacc1 = new PremiumAccount("Mohit Kumar", "mohitk.code@gmail.com", "Lifetime Ultra Pro Max Family Plan")
// console.log(pacc1)
