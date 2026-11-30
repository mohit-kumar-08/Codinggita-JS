var matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

for (let i = 0; i < matrix.length; i++) {
    for (let j = matrix[0].length - 1; j >= 0; j--) {
        console.log(matrix[i][j])
    }
};
