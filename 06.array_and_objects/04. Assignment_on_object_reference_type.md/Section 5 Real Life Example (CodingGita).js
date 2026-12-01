//1. Create a student profile object with name, course, and marks. Create a second variable that holds a reference to the same profile (as if it is used for display). Update the marks through the display variable and print both the original profile and the display variable.

// let studentProfile = {
//     name : "Mohit",
//     course : "CSE",
//     marks : 100
// };
// let studentProfile2 = studentProfile;
// studentProfile2.marks = "NA";
// console.log(studentProfile)
// console.log(studentProfile2)



//2. Simulate a CodingGita system where the same student profile is accessed from two places. Change the course name from one place and the marks from the other place. Print the final profile to show that both places see the latest data.

// let studentProfile1 = {
//     name : "Mohit",
//     age : 17,
//     marks : 100,
//     course : "CSE"
// };
// let studentProfile2 = studentProfile1;
// studentProfile1.course = "NA";
// studentProfile2.marks = "NA";
// console.log(studentProfile1)



//3. Create a profile object. Make two additional references to it. Change the name through the first reference and the marks through the second reference. Print the original profile and confirm both updates are visible.

// let profile = {
//     name : "Mohit",
//     age : 17,
//     marks : 100
// }
// let profile1 = profile;
// let profile2 = profile;
// profile1.name = "NA";
// profile2.marks = "NA";
// console.log(profile);



//4. Write a short scenario: a student’s marks are updated from a “result display” screen that holds only a reference to the main profile. Show with code that the main profile also reflects the new marks, and explain why this happens in one sentence.

// let studentMarksMain = {
//     name : "Mohit",
//     age : 17,
//     marks : 100
// };
// let studentMarksResult = studentMarksMain;
// studentMarksResult.marks = "NA";
// console.log(studentMarksMain);
// a non-primitive datatype only store reference of another non-primitive datatype, and not copy it's code. So when changes are done in a reference, changes happen in all references.
