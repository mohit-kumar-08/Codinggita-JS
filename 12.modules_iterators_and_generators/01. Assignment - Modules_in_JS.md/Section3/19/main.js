import Product, {discount, applyDiscount} from "./store.js";

let product1 = new Product("Realme buds 2", 599, 1);
console.log(applyDiscount(product1.price))
