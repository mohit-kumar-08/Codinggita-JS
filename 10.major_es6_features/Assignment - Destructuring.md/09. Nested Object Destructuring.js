//1. What is nested object destructuring? Why do we use it when working with nested objects?

// Nested object destructuring is assigning a value of a nested object to a variable.



//2. Predict the output:
// let employee = {
//     name: "Mehul",
//     address: {
//         city: "Surat",
//         state: "Gujarat"
//     }
// };
// let { address: { city, state } } = employee;
// console.log(city);
// console.log(state);

// Surat
// Gujrat



//3. Find and correct the error in the following code:
// let company = {
//     name: "Tech Solutions",
//     location: {
//         city: "Pune",
//         country: "India"
//     }
// };
// let { location: city } = company;
// console.log(city);

// let company = {
//     name: "Tech Solutions",
//     location: {
//         city: "Pune",
//         country: "India"
//     }
// };
// let { location: {city} } = company;
// console.log(city);



//4. Given the following object, use nested destructuring to extract the employee's street and city:
// let employee = {
//     name: "Ravi",
//     address: {
//         street: "MG Road",
//         city: "Ahmedabad"
//     }
// };

// let employee = {
//     name: "Ravi",
//     address: {
//         street: "MG Road",
//         city: "Ahmedabad"
//     }
// };
// let {address : {street, city}} = employee;
// console.log(street, city);



//5. Create an object school containing:
// schoolName
// principal object with name and experience
// location object with city and state
// Use nested destructuring to extract and display the principal's name and school's city.

// let school = {
//     schoolName : "lewncewc",
//     principal : {
//         name : "nehirebucbwe",
//         experience : 37
//     },
//     location : {
//         city : "nelhiuwe",
//         state : "cwkbcw"
//     }
// };
// let {principal : {name}, location : {city}} = school;
// console.log(name, city);



//6. Consider the following object:
// let product = {
//     name: "Smart TV",
//     specifications: {
//         screen: "55 inches",
//         resolution: "4K",
//         connectivity: {
//             wifi: true,
//             bluetooth: true
//         }
//     }
// };
// Use nested destructuring to extract name, screen, resolution, wifi, and bluetooth into separate variables. Display them.

// let product = {
//     name: "Smart TV",
//     specifications: {
//         screen: "55 inches",
//         resolution: "4K",
//         connectivity: {
//             wifi: true,
//             bluetooth: true
//         }
//     }
// };
// let {name, specifications : {screen, resolution, connectivity : {wifi, bluetooth}}} = product;
// console.log(name, screen, resolution, wifi, bluetooth);



//7. Create an object college containing collegeName, department, and contact. The department object should contain departmentName and hod. The contact object should contain email and phone.
// Use nested destructuring to extract all the details into separate variables and display them.

// let college = {
//     collegeName : "kvljgjnbui",
//     department : {
//         departmentName : "nxrzwahvbk",
//         hod : "ekbciwebcwl"
//     },
//     contact : {
//         email : "xendiuebb",
//         phone : 3619368491
//     }
// };
// let {collegeName, department : {departmentName, hod}, contact : {email, phone}} = college;
// console.log(collegeName, departmentName, hod, email, phone);
