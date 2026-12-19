//Q1. Returning Objects from Functions
// Create a function getStudent() that declares name, age, and branch variables and returns an object containing these properties using property shorthand.

// function getStudent() {
//     let name = "Mohit";
//     let age = 17;
//     let branch = "CSE";
//     return {
//         name, age, branch
//     }
// };



//Q2. Dynamic Form Fields
// Create a function createFormData() that accepts a field name and its value.
// Return an object that stores the value using the given field name as a dynamic property.

// function createFormData(key, value) {
//     return {
//         [key] : value
//     }
// };



//Q3. API Response Formatting
// Create a function sendResponse(statusCode, data, message) that returns an object containing:
// statusCode
// data
// message
// timestamp (current timestamp using Date.now())
// A computed property named "http_" + statusCode storing a boolean (true if statusCode < 400, otherwise false).
// Use property shorthand and computed property names.

// function sendResponse(statusCode, data, message) {
//     return {
//         statusCode, data, message,
//         timestamp : Date.now(),
//         ["http_" + statusCode] : statusCode < 400 ? true : false
//     }
// };
