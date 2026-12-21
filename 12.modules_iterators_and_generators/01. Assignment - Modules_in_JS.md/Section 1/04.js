//Q4. Debug the Code

// // config.js
// const apiKey = "abc123";
// const timeout = 5000;
// export { apiKey, timeout };
// // main.js
// import apiKey, timeout from "./config.js";
// console.log(apiKey, timeout);


// config.js
const apiKey = "abc123";
const timeout = 5000;
export { apiKey, timeout };
// main.js
import {apiKey, timeout} from "./config.js";
console.log(apiKey, timeout);

