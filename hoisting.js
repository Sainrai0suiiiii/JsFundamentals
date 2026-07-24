// TODO 1: console.log(x) pahile likhnus, ani pachi var x = 5 declare garnus
// Predict garnus: k print huncha?

// console.log(x);
// var x = 5;
/*undefine is the correct output of this code kina bhane var variable are hoisted and initialize as undefine 
so accessing var before assignment printing leads to undefine*/


// TODO 2: same try garnus let sanga - k farak aaucha?

// console.log(y);
// let x = 5;
/* let ko case ma ni error aauxa kina bhane let ni var jastai suru ma undefine hunxa ra ReferenceError dhekhinxa
let Temporal Dead Zone(TDZ) ma hunxa so ReferenceError: Cannot access 'x' before initialization*/

console.log(sayHello())
function sayHello(){
    return"Hello World!";
}

/* function Declaration is fully hoisted , so they can be called before they are declared*/
