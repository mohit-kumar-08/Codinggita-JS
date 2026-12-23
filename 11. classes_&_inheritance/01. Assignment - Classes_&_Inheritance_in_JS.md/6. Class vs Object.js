//Q1. Debug the code & Guess the output
// class Camera {
//     constructor(megapixels) {
//         this.megaPixels = megapixels;
//     }
// }
// const c1 = Camera(48);
// console.log(c1.megapixels);

// class Camera {
//     constructor(megapixels) {
//         this.megaPixels = megapixels;
//     }
// }
// const c1 = new Camera(48);
// console.log(c1.megaPixels);
//------------------------------
// 48



//Q2. Debug the code & Guess the output
// class Pen {
//     constructor(color) {
//         this.color = color;
//     }
// }
// const p1 = new Pen("Blue");
// const p2 = [...p1];
// p2.color = "Black";
// console.log(p1.color);
// console.log(p2.color);

// class Pen {
//     constructor(color) {
//         this.color = color;
//     }
// }
// const p1 = new Pen("Blue");
// const p2 = {...p1};
// p2.color = "Black";
// console.log(p1.color);
// console.log(p2.color);
//----------------------------
// Blue
// Black



//Q3. Theoretical
// Differentiate between a class and an object in terms of purpose, memory allocation, and creation. Can multiple objects of the same class have different property values? Justify your answer.

// A class is blueprint of an object whereas a object stores data in key value pair. multiple objects of the same class can have different property values.



//Q4. Practical
// Create a class Watch with properties brand and type (analog/digital). Create three different objects with unique values and print the details of each to show independent state.

// class Watch {
//     constructor(brand, type) {
//         this.brand = brand,
//         this.type = type
//     }
// }
// let watch1 = new Watch("Titan", "analog")
// let watch2 = new Watch("Boat", "digital")
// let watch3 = new Watch("Noise", "digital")
// console.log(watch1)
// console.log(watch2)
// console.log(watch3)



//Q5. Practical
// Create a class Scoreboard with a property score initialized to 0 and methods addPoints(points) and getScore(). Create two separate objects, update their scores independently, and prove that one object’s score does not affect the other.

// class Scoreboard {
//     constructor(score = 0) {
//         this.score = score
//     }
//     addPoints(points) {
//         this.score += points
//     }
//     getScore() {
//         console.log(this.score)
//     }
// }
// let scoreboard1 = new Scoreboard(0)
// let scoreboard2 = new Scoreboard(0)
// scoreboard1.addPoints(10)
// scoreboard2.addPoints(5)
// scoreboard1.getScore()
// scoreboard2.getScore()
