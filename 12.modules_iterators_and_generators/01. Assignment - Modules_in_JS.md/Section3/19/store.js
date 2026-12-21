export default class Product{
    constructor(name, price, quantity) {
        this.name = name,
        this.price = price,
        this.quantity = quantity
    }
};

export let discount = 10;

export function applyDiscount(price) {
    return price -= price * discount / 100
};
