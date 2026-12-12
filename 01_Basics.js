/*
    - We can also able to declare multiple variables using var, let and const in single line.
    - And assing multiple values to them as well like bellow
*/
// var name = 'Shaikh', age = 20, role = 'admin';
// let name = 'Shaikh', age = 20, role = 'admin';
const name = 'Shaikh', age = 20, role = 'admin';

console.log(name)
console.log(age)
console.log(role)







//V-I-M-P Feference copy, Shallow Copy, and deep copy:
/******************************************************************************************************************/

// Reference Copy:
/*
    - Suppose one array/object exist or already created.
    - Then we created a new variable and assigned the existing array/object name to it.
    - In this case we have not created new array/object we have just copied or assigned the reference of existing array to this new varable.
    - If we change anything inside the referenced variable then both the actual arrya/object or the referenced will be changed.
*/



//Example - take example of object

let arr = [2, 4, 6];
let arr2 = arr;     // we copied reference of arr into arr2.

arr2.pop();  // last element from both will be removed

console.log(arr); // [2, 4]
console.log(arr2); // [2, 4]

// Note: Both will change even if the array or object will be nested or we chaned in arr2 the nested properties.




// Shallow Copy:

/*
    - For copy existing array/object we have create a new array/object and using a ...spread operator we have copied existing into new.
    - If we changed anything within the copied the the actual will remain same or unchanged.
    - But if we changed within nested properties within both array/objects nested properties will be changed.
*/



// Example

let obj = {
    name: 'abc',
    details: {
        age: 20,
    },
};

let obj2 = {...obj};  // here we have shallow copied or created a new object using {} and copied obj.


obj2.name = 'Test';

console.log(obj);   // obj.name will remain unchanged.
console.log(obj2);  // obj2.name will be 'Test'


// But if for nested properties

obj2.details.age = 30;

console.log(obj);  // nested property became age = 30;
console.log(obj2); // nested propety became age = 30;

//O/p: {name .. whatever, details: { age: 30}}




// Note: In shallow copy if changed for nested properties then nested property of both the array/object will be get changed.







// Deep Copy:

/*
    - Its a duplicate copy of a object or array.
    - But the difference is in a deep copied object if we change any property even nested properties.
    - The original object remains unchanged or uneffected. Only that copied object will change.
*/




// Example:
const original = { name: "Alex", address: { city: "Delhi" } };
const deepCopy = structuredClone(original);


// it change only properties of copied object - original will remain unchanged.
deepCopy.name = 'John';
deepCopy.address.city = 'Hyd';

console.log('Original: ', original);
console.log('deepCopy: ', deepCopy);











// Object.freeze();
/******************************************************************************************************************/

/*
    - It make the object properties completely readonly. We cannot mutate or change the object properties.
    - But in case of nested objects or that object will have nested objects/properties. Then Object.freeze() will not effect the nested properties.
    - We can still change or modify the nested properties but not the outer.
*/



// Example

let emp = {
    name: 'Test User',
    age: 25,
    details: {
        city: 'Hyd',
        pin: 431605,
    },
};

Object.freeze(emp); // it freeze or make the object properties compltely readonly


emp.name = "aaa"; // this will not effect for outer properties because it was freeze or readonly

emp.details.city = ""; // this will impact
emp.details.pin = 0;  // this will also change or impacted.


console.log(emp);






// Destructuring:
/******************************************************************************************************************/


// Array destructuring:
// Note: In case of array while destructuring if we passed any name it will work. But in case of object proper targeted key name should be required. 

const arrr = ['red', 'green', 'blue'];

[first, second, third] = arrr;


console.log(first);
console.log(second);
console.log(third);



const [first, second] = ['bule', 'red'];

console.log(first);
console.log(second);




const arrrr = ['red', 'green', 'blue', 'purple', 'orange'];

 [a, b, ...c] = arrrr;

 console.log(a); // 'red'
 console.log(b); // 'green'
 console.log(c); // ['blue', 'purple', 'orange'] - remaining as we spreaded will return in form of array.




 // Object Destructuring

 // Object destructuring
const user = { uname: 'John', uage: 25, country: 'India', pin: 431605};

// See while destructuring we have passed the proper targated names but with spread operator we can pass anything.
const {uname, uage, ...remaining} = user;

console.log(uname); // 'John'
console.log(uage); // 25
console.log(remaining); // {country: 'India', pin: 431605} - remaing with spread operator will return in form of object in case of object.


// Note: In case of nested objects also you know required to pass the proper even nested properties key names.







/******************************************************************************************************************/
console.log('\n')
console.log('/******************************************************************************************************************/')

/*
    - if you check typeof an variable whose value assigned to null - then you will see typeof that variable as object in console
    - for others like Number, String, Boolean, & undefined you will see as they are 
    - but for null its type will be object.
*/
let isAssigned = null

console.log("typeof isAssigned ==>", typeof isAssigned) // output : object





/******************************************************************************************************************/
// OBJECTS
console.log('\n')
console.log('/******************************************************************************************************************/')

/*
    - Two ways to access properties of an object.
    - Using Dot (.) notation
    - Using Bracket [] notation
*/


const info = {
    person : "ABC",
    age: 20,
};

console.log(info.person, info.age)
console.log(info['age'], info['person'])

// we can also change values of object properties using both notations.
info.age = 60;
info['person'] = 'PQR';

console.log('check now')
console.log(info.person, info.age)
console.log(info['age'], info['person'])


// We can also insert new properties into an object using both the notations as:
info.city = "Madrid"; // inserted using dot notation
info["PinCode"] = 431605;  // inserted using bracket notation

console.log(info)








/******************************************************************************************************************/
// ARRAY'S
console.log('\n')
console.log('/******************************************************************************************************************/')

const colors = ['red', 'green'];
console.log(colors)

// We can access array elements using their index numbers as :
console.log("First Elem==>", colors[0]) 
console.log("First Elem==>", colors[1])

// Also we can insert elements into an array using index - since in colors only two items are there right then as :
colors[2] = 'blue'
console.log(colors)


/*
    - in colors array only three items are there as of now - if we are trying to insert like at 7th position then
    - item will be added at 7th position but - in between previous empty slots or undefined items will be added like bellow
*/
colors[7] = 'orange'
console.log(colors)
console.log(colors.length)







/******************************************************************************************************************/
// OPERATORS in JavaScript
console.log('\n')
console.log('/******************************************************************************************************************/')


// Arithematic Operatos (+, -, *, /, %)
// and (Increment ++)  and (decrement --)  operators


let x = 10;
let y = 20;
console.log(++x) // increment by 1 first so ===> 11
console.log(x) // 11
console.log(x++) // first print 11 - but behind the scene it will increment it by 1 - if we pring x after this line x will be ==> 12
console.log(x) // as on line 122 x++ ==> 12


console.log('\n')

console.log(--y) // decrement by 1 first so ===> 19
console.log(y) // 19
console.log(y--) // first print 19 - but behind the scene it will decrement it by 1 - if we pring y after this line y will be ==> 18
console.log(y) // as on line 129 y-- ==> 18






// Assignmet Operatos (+=, -=, etc)...
console.log('\n');


// if we do x += 5 ===> then it will add 5 to x first and print.
x += 5; 
console.log(x) // x will be ===> 17



// Equality operators (==, ===, & !==)
console.log('\n')

// === triple equalto examples
console.log(1 === 1); // true  - both operands values are same and also having number data type.
console.log('1' === 1); // false  - checks values and data type here one is a string and another is a number.

// == double equalto example
console.log('1' == 1); // true - checks only value not the data type

// !== not equalto example
console.log(1 !== 1); // false







// ternary or conditional operator (?)
// We can write the if_else logic with this operator
console.log('\n');

let time = 9;

time < 12 ? console.log("Good Morning") : 
time >= 12 && time <= 17 ? console.log("Good Afternoon") : 
time > 17 && time <=22 ? console.log("Good Evening") : 
console.log('Good Knight');




// Falsy Values
/*
    - undefined
    - null
    - 0
    - ""  empty string
    - false  (Boolean false)
    - Nan
*/

// Tuethy Values
// Apart from the above all truthy values.






//Operator Precedance in JavaScript per also mathematical rules.
/*
    1st       =      %
    2nd       =      *
    3rd       =      /
    4th       =      +
    5th       =      -

*/




// Excersise - Swap the values of variables.
let a = 'red';
let b = 'blue';

let c = b
b = a
a = c
console.log(a)
console.log(b)






// Type Conversion.

/*
    - Type conversion refers to the process of converting vaue of a variable from one data type to another.
*/

//For example : convert a boolean to string
let value = true;
console.log(typeof value) // boolean

// now we will convert the data type of value from boolean to string
value = String(value);
console.log(value, typeof value) // "true" string



// Example 2 :
let num = 123;
console.log(num, typeof num)  // 123 and type will be number

num = String(num);
console.log(num, typeof num) // "123" and type will be string











// Hoisting:
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

/** 
 * - Its a default behaviour of Javascript - Uplifting of variable or function declaration to the top before executing the code is called hoisting.
 */



// Example1

fruite = "Apple";
console.log(fruite);

var fruite;




// Example2
console.log("\n")

greet() // doing function hoisting here...

function greet(){
  console.log('Hello!')
};







// Default Parameter:
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/*
    - Weithin a funciton's parmeters if we set or assig value directly right there to parameters. Such parameters are called default parameters.
    - If we don't pass any argument to default parameters - then it will take the assigned value there within funcitons paranthesis.
    - If we passed arguments to default parameters then it will replace the default value with passed arguments. 
*/


// Example:

function defaultParameter( num=10, age=30) {
    console.log(num);
    console.log(age);
};

defaultParameter(); // it will print num=10, age=30
defaultParameter(50, 50); // it will print num = 50, age = 50 - means will replace the values of default parameters.