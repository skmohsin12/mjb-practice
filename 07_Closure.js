
/*
- A situation where a inner funciton is trying to access or remember variables of its outer function - even if the outer function has completed its execuiton. This is called a closure.
*/

//Example

function outerFunct() {
    let count = 0;

    return function innerFunct() {
        count++;
        console.log(count);
    };
};

const a = outerFunct();

a();  // 1
a();  // 2
a();  // 3

/*
    - See in above example every time when a() is called basecally we are calling outerFunc() it should be 1.
    - But even if the execuiton was done the inner function is remembering its outer functions 
*/