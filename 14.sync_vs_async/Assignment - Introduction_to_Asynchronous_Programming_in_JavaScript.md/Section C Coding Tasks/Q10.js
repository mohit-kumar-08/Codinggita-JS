console.log("Program Started")

let count = 1

let counter = setInterval(() => {
    if (count <= 3) {
        console.log(count)
        count++
    } else {
        clearInterval(counter)
    }
}, 1000)

setTimeout(() => {
    console.log("Program Ended")
}, 4000);
