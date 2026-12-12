//1. Read the following error message and write: error type, problem, and line number.
// Uncaught ReferenceError: discount is not defined
//     at script.js:9

// Error Type:- ReferenceError
// Error Message:- discount is not defined
// Line Number:- 9



//2. Why should we always read the full error message carefully? What three important pieces of information does it give us?

// We should read the full error message as it help us identify the bug in our code.
// It gives us type of error, error message and line number.



//3. Write a program that causes a ReferenceError. Copy the complete error message and label the error type, description, and location.

// console.log(a);
// ReferenceError: a is not defined  //Error Type and Description
//     at Object.<anonymous> (c:\Users\HP\Desktop\JS\Codinggita-JS\07.error_handling_and_debugging\01. Assignment - Error_Handling_&_Debugging_in_JS.md\Section 3 Reading Error Messages.js:20:13)  // Error Location
//     at Module._compile (node:internal/modules/cjs/loader:1934:14)
//     at Object..js (node:internal/modules/cjs/loader:2074:10)
//     at Module.load (node:internal/modules/cjs/loader:1656:32)
//     at Module._load (node:internal/modules/cjs/loader:1448:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47

// Node.js v26.8.2



//4. Cause a TypeError by trying to read a property from null. Write the full error message and explain each part of it.

// let a = null
// console.log(a.name)

// console.log(a.name)  //Error line
//               ^

// TypeError: Cannot read properties of null (reading 'name')  //Error Type and message
//     at Object.<anonymous> (C:\Users\HP\Desktop\JS\Codinggita-JS\07.error_handling_and_debugging\01. Assignment - Error_Handling_&_Debugging_in_JS.md\Section 3 Reading Error Messages.js:38:15)  //Error Location
//     at Module._compile (node:internal/modules/cjs/loader:1934:14)
//     at Object..js (node:internal/modules/cjs/loader:2074:10)
//     at Module.load (node:internal/modules/cjs/loader:1656:32)
//     at Module._load (node:internal/modules/cjs/loader:1448:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47

// Node.js v26.8.2     //Node version



//5. Write any program that produces an error. Copy the full error message, then rewrite the program correctly so the error no longer appears. Show both versions.

// console.log(a)
// let a = 20

// console.log(a)
//             ^

// ReferenceError: Cannot access 'a' before initialization
//     at Object.<anonymous> (c:\Users\HP\Desktop\JS\Codinggita-JS\07.error_handling_and_debugging\01. Assignment - Error_Handling_&_Debugging_in_JS.md\Section 3 Reading Error Messages.js:59:13)
//     at Module._compile (node:internal/modules/cjs/loader:1934:14)
//     at Object..js (node:internal/modules/cjs/loader:2074:10)
//     at Module.load (node:internal/modules/cjs/loader:1656:32)
//     at Module._load (node:internal/modules/cjs/loader:1448:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47

// Node.js v26.8.2

// let a = 20
// console.log(a)
