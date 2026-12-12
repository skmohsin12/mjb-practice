

// There are two ways to define a Function in JavaScript

// 1. Function Declaration using function keyword

function walk(){
    console.log("Walk")
}




// 2. Function Expression - like an arrow function and we put that in a variable that is called an function expression.

const run = () =>{
    console.log("Run")
}


walk();
run()






// Arrow Functions 
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

/*
    - Its a concise or shorter way to write functions with a fat arrow syntax.
    - Its a Es6 feature.
    - With the help of this we can write functions without function keyword and by returning a value in a single line
*/


// Example:

const sum = (a, b) => a + b;

console.log(sum(2, 4));




//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



// Anonymous Functions :

/*
    - Anonymous Function - function which does not have an name or defined without name is called an anonymous function.
    - For example functions like inside Array methods like .map(()=>{}), .filter(()=>{}) - are an kind of annonymous function.
    - Anonymous Functions are often used as callback functions 
*/ 



