console.log("Checking result...");

setTimeout(() => {
    console.log("Result fetched successfully")
    setTimeout(() => {
        console.log("Marks: 85/100")
    }, 1000)
}, 3000);

console.log("Please wait while we fetch your result")
