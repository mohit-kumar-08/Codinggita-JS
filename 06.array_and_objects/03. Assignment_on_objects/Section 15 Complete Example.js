//1. Create a student object with a scores array and a method that returns the total of all scores.

// let student = {
//     scores : [28, 83, 36, 48, 36],
//     total : function() {
//         let totalSum = 0
//         for (let score = 0; score < this.scores.length; score++) {
//             totalSum += this.scores[score]
//         }
//         return totalSum
//     }
// };



//2. Modify the getAverage method so that it works for any number of scores.

// let student = {
//     name : "Mohit",
//     age : 17,
//     marks : [100, 100, 100, 100, 100, 100],
//     getAverage : function(){
//         let total = 0
//         for (let i = 0; i < this.marks.length; i++) {
//             total += this.marks[i]
//         }
//         return total / this.marks.length
//     }
// };



//3. Create an object with a method that returns both total and average of marks.

// let student = {
//     name : "Mohit",
//     age : 17,
//     marks : [100, 100, 100, 100, 100, 100],
//     getAverage : function(){
//         let total = 0
//         for (let i = 0; i < this.marks.length; i++) {
//             total += this.marks[i]
//         }
//         return `Total => ${total}
//         Average =>  ${total / this.marks.length}`
//     }
// };



//4. Write a method that returns the highest score from the scores array using this.

// let student = {
//     name : "Mohit",
//     age : 17,
//     marks : [100, 100, 100, 100, 100, 100],
//     HighestMarks : function(){
//         let maximunMarks = -Infinity
//         for (let i = 0; i < this.marks.length; i++) {
//             if (this.marks[i] > maximunMarks) {
//                 maximunMarks = this.marks[i]
//             }
//         }
//         return maximunMarks
//     }
// };



//5. Create a student object with name, scores array, and two methods: one for average and one for grade (A/B/C based on average).

// let student = {
//     name : "Mohit",
//     scores : [100, 100, 100, 100, 100, 100],
//     getAverage : function(){
//         let total = 0
//         for (let i = 0; i < this.marks.length; i++) {
//             total += this.marks[i]
//         }
//         return total / this.marks.length
//     },
//     grade : function() {
//         average = this.getAverage()
//         if (average >= 75) {
//             return "A"
//         } else if (average >= 50) {
//             return "B"
//         } else {
//             return "C"
//         }
//     }
// };
