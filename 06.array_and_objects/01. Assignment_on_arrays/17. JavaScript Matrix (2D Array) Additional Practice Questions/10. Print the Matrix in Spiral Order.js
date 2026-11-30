var matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

let t=0;
    let r=matrix[0].length-1;
    let l=0;
    let b=matrix.length-1;
    let ans =""

for(let i=l; i<=r; i++){
    ans+=matrix[t][i]+" "
}
t++;

for(let i=t; i<=b; i++){
    ans+=matrix[i][r]+" "
}
r--;

for(let i=r; i>=l; i--){
    ans+=matrix[b][i]+" "
}
b--;

for(let i=b; i>=t; i--){
    ans+=matrix[i][l]+" "
}
l++;

ans += matrix[1][1]

console.log(ans)

