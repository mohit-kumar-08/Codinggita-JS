import Student from "./student.js";
import { schoolName } from "./school.js";

let s1 = new Student("Mohit", 100);
let s2 = new Student("Nwk", 37);

console.log(s1.getResult(), schoolName);
console.log(s2.getResult(), schoolName);
