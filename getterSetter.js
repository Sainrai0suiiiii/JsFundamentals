// TODO: Product object banaunus with:
// - price, quantity properties
// - get totalCost() → price * quantity return garos
// - set applyDiscount(percent) → price lai discount apply garos
const  Product = {
    price : 100,
    quantity : 5,
    get totalCost(){
        return this.price*this.quantity;
    },
    set applyDiscount(percent){
        this.price = this.price - (this.price*percent/100);

    }
};
console.log(Product.totalCost);
Product.applyDiscount = 20;
console.log(Product.totalCost);

