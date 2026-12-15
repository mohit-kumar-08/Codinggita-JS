//1. What is the rest operator in array destructuring? Why do we use ...?

// rest operator is used when we want to assign values of array to  new array or when we don't know how many values are there in an array.



//2. Predict the output:
// let numbers = [5, 10, 15, 20, 25];
// let [first, second, ...remaining] = numbers;
// console.log(first);
// console.log(second);
// console.log(remaining);

// 5
// 10
// [15, 20, 25]



//3. Find and correct the error in the following code:
// let subjects = ["Maths", "English", "Science", "Computer"];
// let [...remaining, first] = subjects;
// console.log(first);
// console.log(remaining);

// let subjects = ["Maths", "English", "Science", "Computer"];
// let [first, ...remaining] = subjects;
// console.log(first);
// console.log(remaining);



//4. Given an array of six city names, use destructuring to extract the first two cities separately and store all remaining cities in another array.

// let cities = ["Jaipur", "Pune", "Delhi", "Kota", "Bombay", "Ahmedabad"];
// let [city1, city2, ...remainingCities] = cities;
// console.log(city1, city2, remainingCities);



//5. Given the following array:
// let marks = [85, 90, 78, 92, 88, 95];
// Use destructuring to extract the first mark and the remaining marks into a separate array.

// let marks = [85, 90, 78, 92, 88, 95];
// let [firstMarks, ...remainingMarks] = marks;
// console.log(firstMarks, remainingMarks);



//6. Create an array containing eight student names. Use destructuring to extract the first, second, and third students separately. Store all the remaining students in an array and display it.

// let studentNames = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
// let [first, second, third, ...remaining] = studentNames;
// console.log(first, second, third, remaining);



//7. Consider the following array:
// let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
// Use destructuring to:
// Extract the first product as mainProduct.
// Extract the second product as secondaryProduct.
// Store all remaining products in otherProducts.
// Display all three variables.

// let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
// let [mainProduct, secondaryProduct, ...otherProducts] = products;
// console.log(mainProduct, secondaryProduct, otherProducts);
