//Q1. Debug the code & Guess the output
// class X {
//     showX() { console.log("X"); }
// }
// class Y extends X {
//     showY() { console.log("Y"); }
// }
// class Z extends X, Y {
//     showZ() { console.log("Z"); }
// }
// const obj = new Z();
// obj.showX();

// class X {
//     showX() { console.log("X"); }
// }
// class Y extends X {
//     showY() { console.log("Y"); }
// }
// class Z extends X {
//     showZ() { console.log("Z"); }
// }
// const obj = new Z();
// obj.showX();
//---------------------
// X



//Q2. Guess the output
// class Machine {
//     power() { console.log("Power ON"); }
// }
// class Computer extends Machine {
//     boot() { console.log("Booting OS"); }
// }
// class Laptop extends Computer {
//     fold() { console.log("Laptop folded"); }
// }
// const l = new Laptop();
// l.power();
// l.boot();
// l.fold();

// class Machine {
//     power() { console.log("Power ON"); }
// }
// class Computer extends Machine {
//     boot() { console.log("Booting OS"); }
// }
// class Laptop extends Computer {
//     fold() { console.log("Laptop folded"); }
// }
// const l = new Laptop();
// l.power();
// l.boot();
// l.fold();
//-----------------------
// Power ON
// Booting OS
// Laptop folded



//Q3. Theoretical
// Name the inheritance types that JavaScript classes support. Why is multiple inheritance using extends not allowed, and what techniques can be used to achieve similar behaviour?

// JavaScript classes supports single, multilevel, hierarchical and multiple inheritance. Multiple inheritance using extends not allowed becuase javaScript directly dosen't support multiple inheritance. We can acheive similar behaviour using Mixins or compositions.



//Q4. Practical
// Demonstrate multilevel inheritance with the structure:
// Gadget → Phone → SmartPhone
// Each class should have one unique method. Create a SmartPhone object and call methods from all three levels.

// class Gadget {
//     intro1() {
//         console.log("A gadget")
//     }
// }
// class Phone extends Gadget {
//     intro2() {
//         console.log("A Phone")
//     }
// }
// class SmartPhone extends Phone {
//     intro3() {
//         console.log("A Smartphone")
//     }
// }
// let smartphone = new SmartPhone()
// smartphone.intro1()
// smartphone.intro2()
// smartphone.intro3()



//Q5. Practical
// Demonstrate hierarchical inheritance: Create a parent class Document with a method open(). Create two child classes PDF and Word that inherit from Document and add their own methods. Create objects of both children and show they can access the parent method.

// class Document {
//     open() {
//         console.log("Opening Document")
//     }
// }
// class PDF extends Document {
//     open() {
//         super.open()
//         console.log("Opened PDF")
//     }
// }
// class Word extends Document {
//     open() {
//         super.open()
//         console.log("Opened Word")
//     }
// }
// let pdf = new PDF();
// let word = new Word();
// pdf.open()
// word.open()
