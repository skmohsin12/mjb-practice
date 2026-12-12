/**
 - Recursion in javascript refers to a term when we call a funtion within its body itself repeatedly untill it reaches to a specific condition or desired result.
*/


 // For example,
    // if call pow(2, 2) = 4 it will print
    // if call pow(2, 3) = 8 it will print
    // if call pow(2, 4) = 16 it will print

 // First without recursion.

 const pow = (x, n) => {
    let result = 1; // here 1 refers to 2 onza 1 or 2 x 1. It should not be zero because tables start from one not zero.
    
    for(let i = 1; i <= n; i++){
        result *= x;
    }
    console.log(result);
    //or return result;
 };

//  pow(2, 2)
//  pow(2, 3)
//  pow(2, 8)








//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// OR Simple example of Recursion
/** 
 - Write a function that will return factorial of a given number.
 - Factorial means for example 5 provided then factorial of five will be 5x4x3x2x1
*/

const factorial = (n) => {

    if(n === 0){
        return 1
    } else {
        return n * factorial(n - 1);
    }
};

console.log(factorial(5));

// Output: 120








//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>





// Flat the given array using Recursion 

let arr = [2, 4, [6, 8, [9, 10, [36, 24], 12], 25]];

const recFunct = (arr) => {
    let flatArr = [];

    for(let elem of arr){
        if(Array.isArray(elem)){
            flatArr.push(...recFunct(elem));
        }else {
            flatArr.push(elem);
        };
    };

    return flatArr;
};

console.log("Result: ", recFunct(arr));








//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>






// Print nested object key and value pair without similar like arr.flat(Infinity);
// we can do this using a recursion funciton.

let details = {
  name: "Tech Corp",
  employee: {
    empName: "John Doe",
    address: "Somewhere",
    city: {
      cName: "Noida",
      pin: 431605
    },
  },
};


const printDetails = (obj) => {

    for(let key in obj){
        if(typeof obj[key] === "object"){
            printDetails(obj[key]);
        }else {
            console.log(key, ":", obj[key]);
        };
    };
};

printDetails(details);