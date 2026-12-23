//Q1. Debug the code & Guess the output
// class Device {
//     constructor(brand) {
//         this.brand = brand;
//     }
// }
// class Smartphone extends Device {
//     constructor(brand, os) {
//         this.os = os;
//         this.brand = brand;
//     }
//     info() {
//         console.log(`${this.brand} runs on ${this.os}`);
//     }
// }
// const s = new Smartphone("OnePlus", "Android");
// s.info()

// class Device {
//     constructor(brand) {
//         this.brand = brand;
//     }
// }
// class Smartphone extends Device {
//     constructor(brand, os) {
//         super(brand)
//         this.os = os;
//     }
//     info() {
//         console.log(`${this.brand} runs on ${this.os}`);
//     }
// }
// const s = new Smartphone("OnePlus", "Android");
// s.info();
//---------------------
// OnePlus runs on Android



// Q2. Debug the code & Guess the output
// class Food {
//     constructor(name) {
//         this.name = name;
//     }
// }
// class Pizza extends Food {
//     constructor(name, size) {
//         super();
//         this.size = size;
//     }
//     order() {
//         console.log(`Ordered ${this.size} ${this.name}`);
//     }
// }
// const p = new Pizza("Margherita", "Large");
// p.order();

// class Food {
//     constructor(name) {
//         this.name = name;
//     }
// }
// class Pizza extends Food {
//     constructor(name, size) {
//         super(name);
//         this.size = size;
//     }
//     order() {
//         console.log(`Ordered ${this.size} ${this.name}`);
//     }
// }
// const p = new Pizza("Margherita", "Large");
// p.order();
//------------------------
// Ordered Large Margherita



//Q3. Theoretical
// Why must super() be called before using this inside a child class constructor? What error occurs if super() is omitted when the child class defines its own constructor?

//When a child class has its own constructor, you must call super() before using this.



// Q4. Practical
// Create a parent class Course with properties title and duration. Create a child class OnlineCourse that adds a property platform. Use super() correctly and add a method showCourseInfo(). Create an object and display all details.

// class Course {
//     constructor(title, duration) {
//         this.title = title,
//         this.duration = duration
//     }
// }
// class OnlineCourse extends Course {
//     constructor(title, duration, platform) {
//         super(title, duration)
//         this.platform = platform
//     }
//     showCourseInfo() {
//         return `Title: ${this.title}, Duration: ${this.duration}, Platform: ${this.platform}`
//     }
// }
// let course1 = new OnlineCourse("CSE", 4, "CG");
// console.log(course1.showCourseInfo())



//Q5. Practical
// Create a parent class VehiclePart with partName and cost. Create a child class Engine that adds horsePower. Use super() and write a method that prints all three values. Demonstrate with an object.

// class VehiclePart {
//     constructor(partName, cost) {
//         this.partName = partName,
//         this.cost = cost
//     }
// };
// class Engine extends VehiclePart {
//     constructor(partName, cost, horsePower) {
//         super(partName, cost)
//         this.horsePower = horsePower
//     }
//     displayInfo() {
//         return this.partName, this.cost, this.horsePower
//     }
// };
// let e1 = new Engine("Maliport", 59000, 9);
// console.log(e1.displayInfo())
