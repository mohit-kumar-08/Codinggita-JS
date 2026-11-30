var matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90],
    [11, 22, 33]
];

let result = "";

for (let i = 0; i < matrix.length; i++) {
    result += matrix[i][1]
    result += " "
};
console.log(result);
