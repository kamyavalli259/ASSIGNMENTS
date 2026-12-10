/*
Create four callback function- for arithmetic operation accepting two variable and returning respective result.  Like addition(a,b).
 Define Calculator HOF function 
to perform all operation and will call like calculate(20, 10, addition); Similarly pass all arithmetic function one by one
*/

//callback function at the top
function addition(a, b){
    return a+b ;
}

function subtraction(a,b){
    return a-b;
}

function multiplication(a,b){
    return a*b;
}

function division(a,b){
    return a/b;
}

function calculator(x, y, callback){
    return callback(x,y);

}

console.log(calculator(20, 10, addition));
console.log(calculator(20, 10, subtraction));
console.log(calculator(20, 10, multiplication));
console.log(calculator(20, 10, division));