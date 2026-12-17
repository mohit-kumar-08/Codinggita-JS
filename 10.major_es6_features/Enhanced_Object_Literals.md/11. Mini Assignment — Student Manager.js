// Create a function createStudent that returns an object with:
// Properties:
// name
// age
// branch
// city (default value: "Ahmedabad")
// Methods:
// show() → prints all details
// Computed Property:
// Store marks under the key "mark_<year>"

function createStudent(name, age, branch, year, marks, city = "Ahmedabad") {
    return {name, age, branch, ["mark_" + year] : marks, show() {
        console.log(name, age, branch, year, marks, city)
    }}
};
console.log(createStudent("Mahir", 19, "CSE", 2024, 92));
