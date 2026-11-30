//1. Create a student object that contains an address object with city and pincode.

// let student = {
//     name : "Mohit",
//     age : 17,
//     address : {
//         city : "Jaipur",
//         pincode : 302012
//     }
// };



//2. Access and print the city from a nested address object.

// let student = {
//     name : "Mohit",
//     age : 17,
//     address : {
//         city : "Jaipur",
//         pincode : 302012
//     }
// };
// console.log(student.address.city)



//3. Create a company object with a nested address and an array of employees.

// let company = {
//     address : {
//         city : "Ahmedabad",
//         state : "Gujrat"
//     },
//     employees : ['A', 'B', 'C', 'D']
// };



//4. Use a for...in loop to print all properties of a nested object.

// let student = {
//     name : "Mohit",
//     age : 17,
//     address : {
//         city : "Jaipur",
//         pincode : 302012
//     }
// };
// for (let key in student.address) {
//     console.log(`${key}: ${student.address[key]}`)
// };



//5. Create a deeply nested object (object inside object inside object) and access the innermost value.

// let student = {
//     name : "Mohit",
//     age : 17,
//     address : {
//         houseNumber : 2886372,
//         country : "India",
//         location : {
//             state : "Rajasthan",
//             city : "Jaipur"
//         }
//     }
// };
// for (let key in student.address.location) {
//     console.log(student.address.location[key])
// }
