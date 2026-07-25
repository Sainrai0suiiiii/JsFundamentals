// TODO 1: arguments object use garera sumAll() function banaunus (jati number pathaye pani sum garos)
// arguments vs rest operator
function sumAll(){
    let sum = 0;

    for (let i = 0; i<arguments.length; i++ ){
        sum += arguments [i];
    }
    return sum;

}

console.log(sumAll(2,3,4,5));
console.log(sumAll(2,4,5));
console.log(sumAll(2,3,4,5,100));

function subAll (){
    let sub = 0;
    for(let i = 0; i<arguments.length;i++){
        sub -= arguments[i];

    }
    return sub;
}
console.log(subAll(3,3,4));
console.log(subAll(356756,3,4));
console.log(subAll(3,385,4));
console.log(subAll(3,5,4676));


// rest operator (...nums) prayog garera 
function add(...nums){
    let sum = 0;
    for(let num of nums){
        sum +=num;
    }
    return sum;
}
console.log(add(23,44,33));
console.log(add(45,85,22));

function subb(...nums){
    let sub = 0;
    for(let num in nums){
        sub -= num;
    }
    return sub;
}
console.log(sub(23,33,4));
console.log(sub(23,33,4));
console.log(sub(23,33,4));

// TODO 3: 
// Real use case - createInvoice(customerName, ...items) 
// jasle customer name ra items list print garos
//create invoice 
function createInvoice(customerName,...items){
    console.log("Customer Name:",customerName);
    console.log("ItemName:");

    for(let item of items){
        console.log("-",item);
    }
}
createInvoice(
    "sain rai",
    "Laptop",
    "Mouse",
    "Keyboard"
);

