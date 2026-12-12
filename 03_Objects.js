// FATORY FUNCTIONS

/*  An Function which may produce or return an object is an Factory function.  */

//For Example,
// The following function dynamically providing values to object properties means producing an object as well as returning that object.


const factoryFunction = (radius, x, y, isVisible) => {
  return {
    radius: radius,
    locaiton: {
      x: x,
      y: y,
    },
    isVisible: isVisible,
    draw: (shape) => {
      return `The shape is ${shape}`; // return in form of literal to avoid extra undefined in console
    },
  };
};


console.log(factoryFunction(1, 20, 10, false))

console.log("\n")
console.log(factoryFunction().draw("square")) // now it will not return extra undefined in console.








console.log("\n");
// CONSTRUCTOR FUNCTIONS

/* An function which may create or construct an object is called an CONSTRUCTOR FUNCTION. */

// Naming convension for constructor function is Pascal Notation or convention like : FactoryFunction (First letter of each word capital).

//Rules
// Constructor funciton keyword for declaring
// Use pascal case notation (First letter of each word capital).
// While invoking always use new keyword.

function Circle (radius, border){
    this.radius = radius;
    this.border = border;
    this.draw = function(){
        console.log("Draw")
    }
}

const circle = new Circle(2, 2.5);

console.log(circle) // creating and returning an object like ===> { radius: 2, border: 2.5, draw: [Function (anonymous)] }




console.log("\n");

let newObj = {
  name: "abc"
};


// Arrays and objects are dynamic we can add properties into them at run time as well as follows:

newObj.age = 20; // adding new property into newObj using dot notation.
newObj["pin"] = 431605;  // adding new property into newObj using bracket [] notation.


// adding a method as well into newObj using dot notation.
newObj.draw = function(){   
  console.log("Draw an circle");
}

console.log(newObj);
console.log(newObj.draw());

console.log("Check Type==>", typeof newObj.draw)

function newFunc(){}
console.log("Check Type==>", typeof newFunc)



/*
  Difference between a function or a method.
  Note: If an function is a part of an object we can call it a method AND if a function has been declared independently then we can call it a Function.
*/





// deleting properties from an object

delete newObj.draw;
delete newObj.pin;
delete newObj.age;

console.log("\n")
console.log(newObj)








//Some built in constructors in JavaScript
// Object()
// String()
// Number()
// Boolean ... etc.


// Object Constructor - that will construct an object appart from object literals {}
console.log("\n")
const obj = new Object({age : 25, name : "john doe"})
console.log("obj==>", obj)
console.log("obj==>", obj.age)
console.log("obj==>", obj.name)





// String Constructor - appart from string literal
const str = new String("how are you my friend.");
console.log("\n");
console.log(str.charAt(0).toUpperCase())


// Program to capital first letter of each word in above string.
const capitalizeStr = (input) =>{
  const text = input.split(" ")
  const output = text.map((elem)=>{
    return elem.charAt(0).toUpperCase() + elem.slice(1);
  }).join(" ");


  console.log(output)
}

capitalizeStr(str)




// Number
const num = Number(23)
console.log("Number ===>", num)








console.log("\n")
// Cloning an Object.

const sampleObj = {
  name: 'pqr',
  age: 31,
  pin: 431605,
  address: "Nanded"
};



const byIterating = {};
for(let keys in sampleObj){
  byIterating[keys] = sampleObj[keys]
}

console.log("Cloned or Copied by iterating==>", byIterating)





const sample2 = {
  area : "Arsh Colony",
  mob: 9881188923
}


// Shallow copy
const bySpreedOpp = {...smapleObj, ...sample2}
console.log("Cloned or Copied by bySpreedOpp==>", bySpreedOpp)


const targetObj = {goal: "Want to join an MNC."}
// const byAssig = Object.assign({}, smapleObj, sample2) // first parameter in Object.assign() is an empty or any existing object and you can pass one or more targated objects that you want to put or spreed in byAssig.
const byAssig = Object.assign(targetObj, smapleObj, sample2) // first parameter in Object.assign() is an empty or any existing object and you can pass one or more targated objects that you want to put or spreed in byAssig.
console.log("Cloned or Copied by byAssig==>", byAssig)




// We can also spread array using spread operators.
const arr = [2, 5, 6];
const spreadArr = [...arr, "abc", "pqr"]
console.log("spreadArr===>", spreadArr)






console.log("\n")


// TEMPLATE LITERAL ``

/*
  - With the help of template literal we can write or break strings into different line.
  - We can put another variables data into string and display using ${}.
  - We can put any logic like mathematical logic or anything javascript code inside ${}
*/


const name = "Shaikh Mohsin"
const tempLit = `
Hi,
I am ${name} writing this email ...
do the needful ...

Thanks and regards
XYZ
${new Date()}
${5 + 6}
`

console.log(tempLit)






// EXCERSISES

// W.A.P that will take an object and print its key and value names in console.
console.log("\n");
const address = {
  street: 'abc',
  city: "Nanded",
  zipCode: 431605,
};

const showAddress = (obj) =>{

  for(let key in obj){
    console.log(key, ":", obj[key])
  }
}

showAddress(address)





console.log("\n")
function factFuncExp(){
  return {
    street: 'abc',
    city: "Nanded",
    zipCode: 431605,
  };
}


console.log("factFuncExp ===>", factFuncExp())




console.log("\n")
function ConstructorFunctionExp(){
  this.street = 'PQR' 
  this.city = "Nanded"
  this.zipCode = 431605
}


const callCunst = new ConstructorFunctionExp()
console.log("ConstructorFunctionExp ===>", callCunst)









console.log("\n")
console.log("An interview question.")


const obj1 = {
  a: "One",
  b: "Two",
  a: "Three",
}

/*
  - If print the above object then it will print only like : { a: 'Three', b: 'Two' }
  - Becase the key (a) repeated two times - that why it will consider same or only single one.
  - But the value of (a) will be replaced or reassigned by "One" to "Three".
*/
console.log("Output for above object ==>", obj1)