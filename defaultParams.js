// TODO: calculateDiscount(price, discountPercent = 10) function banaunus
// discount napathaye 10% default huna parcha
function calculateDiscount(price, discountPercent =10){
    let discount = (price * discountPercent)/100;
    let finalPrice = price - discount;
    return finalPrice;

}
console.log(calculateDiscount(1000));
console.log(calculateDiscount(1000,20));

// Test cases:
// calculateDiscount(1000) → 900 huna parcha
// calculateDiscount(1000, 20) → 800 huna parcha