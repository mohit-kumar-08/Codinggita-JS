//1. Create a student object using object literal syntax.

// let student = {
//     name : "Mohit",
//     age : 17
// };



//2. Create an empty object using new Object() and add three properties to it.

// let obj = new Object();
// console.log(obj);
// obj.key1 = "value 1";
// obj.key2 = "value 2";
// obj.key3 = "value 3";



//3. Create a constructor function named Car that accepts brand and model, then create two car objects using it.

// function Car(brand, model) {
//     this.brand = brand;
//     this.model = model;
// };

// let car1 = new Car("Maruti Suzuki", "Omni");
// let car2 = new Car("Tata", "Thar");
// console.log(car1);
// console.log(car2);



//4. Create the same employee data once using object literal and once using a constructor function.

// let employee1 = {
//     name : "nbyue",
//     age : 35
// };

// function employeeConstructor(name, age) {
//     this.name = name;
//     this.age = age
// };
// let employee2 = new employeeConstructor("dbhguf", 25)

// console.log(employee1);
// console.log(employee2);



//5. Create three student objects using a constructor function and store them in an array.

// function studentConstructor(name, age) {
//     this.name = name;
//     this.age = age;
// };
// let student1 = new studentConstructor("Mohit", 17);
// let student2 = new studentConstructor("Pushpa", 18);
// let student3 = new studentConstructor("Prince", 18);

// let studentArray = [student1, student2, student3];
