//1. What are HTML templates in JavaScript? Why are template literals useful when creating HTML content dynamically?

// HTML template in javascript is the HTML code written inside in backticks. template literals useful when creating HTML content dynamically because it allow us to enter variables inside it easily.



//2. Predict the output of the following code:
// let product = "Smartphone";
// let price = 25000;
// let html = `
// <div>
//     <h2>${product}</h2>
//     <p>Price: Rs. ${price}</p>
// </div>
// `;
// console.log(html);

// <div>
//     <h2>${product}</h2>
//     <p>Price: Rs. ${price}</p>
// </div>



//3. Find and correct the mistake in the following code:
// let course = "Full Stack Development";
// let duration = "6 Months";
// let card = "
// <div>
//     <h2>${course}</h2>
//     <p>${duration}</p>
// </div>
// ";
// console.log(card);

// let course = "Full Stack Development";
// let duration = "6 Months";
// let card = `
// <div>
//     <h2>${course}</h2>
//     <p>${duration}</p>
// </div>
// `;
// console.log(card);



//4. Create an HTML template for a book card using JavaScript variables bookName, author, and price. Display all three details using appropriate HTML tags.

// let bookName = "Atomic Habits";
// let author = "James Clear";
// let price = 599;
// let card = `
// <div class="card">
//     <p>${bookName}</p>
//     <p>${author}</p>
//     <p>${price}</p>
// </div>`
// console.log(card)



//5. Create an HTML template for a restaurant menu item using the variables dishName, category, and price. Display the information inside a div element.

// let dishName = "Poha";
// let category = "Greatest of all Time";
// price = 50;
// console.log(`
// <div>
//     <p>Dish name : ${dishName}</p>
//     <p>Dish category : ${category}</p>
//     <p>Dish price : ${price}</p>
// </div>`)



//6. Create an HTML template for an employee profile using the variables employeeName, designation, department, and experience. Use appropriate HTML elements such as h2, p, and span.

// let employeeName = "Deb";
// let designation = "Manager";
// let department ="IT";
// let experience = 5;
// console.log(`
// <div class="employee-details">
//     <h2>${employeeName}</h2>
//     <p>Designation : ${designation}</p>
//     <p>Department : ${department}</p>
//     <p>Experience : ${experience} Years</p>
// </div`)



//7. Create an HTML template for a shopping product card using the variables productName, price, discount, and stockStatus. Display the product details and calculate the discounted price directly inside the template literal.

// let productName = "Realme Buds 2";
// let price = "599";
// let discount = "5";
// let stockStatus = "Out of Stock";
// console.log(`
// <div class="product-card">
//     <p>Product Name : ${productName}</p>
//     <p>Price : ${price}</p>
//     <p>Discount : ${price * discount / 100}</p>
//     <p>Stock Status : ${stockStatus}</p>
// </div>`)
