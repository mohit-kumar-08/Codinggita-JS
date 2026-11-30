var matrix = [
    [10, 20, 30, 40],
    [50, 60, 70, 80],
    [90, 11, 22, 33],
    [44, 55, 66, 77]
];

let result = "";

for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[0].length; j++) {
        if (i == j) {
            result += matrix[i][j]
            result += " "
        }
    }
};
console.log(result);
