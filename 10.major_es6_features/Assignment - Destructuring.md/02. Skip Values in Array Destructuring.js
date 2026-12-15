//1. How can we skip elements while using array destructuring? Explain with an example.

// We can skip elements while using array destructuring by using commas.



//2. Predict the output:
// let numbers = [10, 20, 30, 40, 50];
// let [first, , third, , fifth] = numbers;
// console.log(first);
// console.log(third);
// console.log(fifth);

// 10
// 30
// 50



//3. Find and correct the mistake in the following code to extract the first and third elements:
// let fruits = ["Apple", "Mango", "Orange"];
// let [first, third] = fruits;
// console.log(first);
// console.log(third);

// let fruits = ["Apple", "Mango", "Orange"];
// let [first, , third] = fruits;
// console.log(first);
// console.log(third);



//4. Given the following array, extract only the first and fourth elements using destructuring:
// let subjects = ["Maths", "Science", "English", "Computer", "Physics"];

// let subjects = ["Maths", "Science", "English", "Computer", "Physics"];
// let [subject1, , , subject4] = subjects;
// console.log(subject1, subject4);



//5. Given an array containing a person's name, age, gender, city, and profession, use destructuring to extract only the name, city, and profession.

// let person = ["Mohit", 17, "Male", "Jaipur", "Student"];
// let [name, , , city, profession] = person;
// console.log(name, city, profession);



//6. Consider the following array:
// let details = ["Laptop", 45000, "Dell", 2, "Electronics"];
// Use destructuring to extract the product name, brand, and category. Skip the remaining values.

// let details = ["Laptop", 45000, "Dell", 2, "Electronics"];
// let [name, , brand, , category] = details;
// console.log(name, brand, category);



//7. Create an array containing seven days of the week. Use destructuring to extract the first, third, fifth, and seventh days. Skip the remaining elements and display the extracted values.

// let days = ["Monday", "Tuesday", "Wednesday", "Thrusday", "Friday", "Saturday", "Sunday"];
// let [first, , third, , fifth, , seventh] = days;
// console.log(first, third, fifth, seventh);
