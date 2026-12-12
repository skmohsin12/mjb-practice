

// What is Currying in Javascript ?


/*
    - A technique of writing and calling nested funcitons within each other.
    - And each function will also accept parameters.

    - And while calling those functions and passing arguments it will allow to call with the most parent function name.
    - And pass arguments for each nested function seperately within round brackets in a single line.
*/




// Example:


function addCurr(a){
    return function(b){
        return function(c){
            return a + b + c;
        };
    };
};


console.log(addCurr(2)(2)(2));






// The same in a single line using arrow funciton

const addUsingArrow = a => b => c => a + b + c;


console.log(addUsingArrow(6)(2)(2));