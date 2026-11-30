var matrix = [
    [10, 20, 30, 40],
    [50, 60, 70, 80],
    [90, 11, 22, 33],
    [44, 55, 66, 77]
];

elementIndex = matrix[0].length - 1

for (let i = 0; i < matrix.length; i++) {
    console.log(matrix[i][elementIndex])
    elementIndex -= 1
};
