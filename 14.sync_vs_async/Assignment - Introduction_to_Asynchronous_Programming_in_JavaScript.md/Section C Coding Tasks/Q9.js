let count = 1;

let counter = setInterval(() => {
    if (count <= 8) {
        console.log(count)
        count++
    } else {
        clearInterval(counter)
    }
}, 1000)
