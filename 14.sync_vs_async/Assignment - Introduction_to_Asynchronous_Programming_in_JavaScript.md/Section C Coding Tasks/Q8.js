console.log("Order Placed");

setTimeout(() => {
    console.log("Food is being prepared")
    setTimeout(() => {
        console.log("Food is ready")
    }, 3000);
}, 2000);

console.log("You can continue browsing");
