// TODO 1: Function declaration banaunus - subtractNumbers(a, b) jasle a-b return garos
function subtractNumbers(a,b){
    return a-b;
    
}
console.log("Subtractions:",subtractNumbers(5,2));

// TODO 2: Same logic function expression ma likhnus - subtractExpr variable ma

const subtractExpr = function (a,b){
    return a - b;

};
console.log("Subtraction:",subtractExpr(10,2));

//TODO 3: Console.log garera test garnus - dubai declaration ra expression call agadi banaunus
// (ie: expression banaunu agadi call garda k huncha herनुहोस्)

// yo expression lay actual ma function declaration (1.NO) ra function expression (2.NO) ma hostiong 
// ko farak dhekhauna khojeko ho ... function declaration hoisted hunxa (code execute garna aghi function memeory ma rakhi dinxa)
//so hami lay suru ma console.log(subtractNumbers(5,2)) function bhanda agi ni declear garna milxa..
// tara function expression ma bhane error aaunxa(ReferenceError : Cannot access"subtractExpr" before initialization ) aauxa
// why? because const and let are hoisted however not initialize so accessing before initialization is not possible in programming 
