//Q3. Debug the Code
// // student.js
// export default class Student {
//   constructor(name) {
//     this.name = name;
//   }
// }
// // main.js
// import { Student } from "./student.js";
// const s = new Student("Riya");
// console.log(s.name);


// student.js
export default class Student {
  constructor(name) {
    this.name = name;
  }
}
// main.js
import Student from "./student.js";
const s = new Student("Riya");
console.log(s.name);
