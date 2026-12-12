

// Similar to array.methods we have like .map(), .filter(), .reduce(), etc.
// The call, bind, and apply are methods for functions.
// On functionName.call(), functName.bind(), functName.apply()


/*
 - Explain from this point.
 - The call, bind, and apply are the methods for functions.
*/


// Call() method.

/*
    - The call method immediatly invoke the function.
    - When we call a funciton with call() method then it will allow to pass reference for this keyword within its first argument. Then after multiple comma seperated arguments for the function.
    - FYI Within first argument must to pass a object.
*/

// Example:

const user = {
    firstName: "John",
    lastName: "Doe",
};


// Note:- dont use arrow function use vanilla function while demonstration then it will work.
// Here within sayHi(greet, symbol) no need parameter to cath passed this reference. We can directly get those object properties using this keyword as this.firstName, this.lastName, etc.
function sayHi(greet, symbol){

    // within above greet = will catch value of passed "Hello"
    // within above symbol = will catch value of passed "!"
    console.log(greet, " ", this.firstName, " ", this.lastName, symbol);
};


// see here while calling within first argument of call() method it allowed to pass an object as reference for this keyword in the above sayHi() function.
sayHi.call(user, "Hello", "!");






/***********************************************************/

// Apply() method.

/*
   - The apply() method is most similar to the call() method.
   - Similarly while calling using apply() method within first argument it will allow to pass reference for this keyword.
   - But for multiple arguments after it will allow to pass them through a array for the funciton.
   - It is required to pass the multiple arguments by putting them into a array - instead of individual comma seperated like call() method.
*/

// Example:

const person = {
    firstName: 'John',
    lastName: 'Doe',
};


function greetPerson(greet, message, symbol){
    console.log(`${greet} ${this.firstName} ${this.lastName} ${symbol} ${message}`);
};


greetPerson.apply(person, ["Hello", "Visit again.", "-"]);






/***********************************************************/

// Bind() method.


/*
    - 1. ==> The only difference is that the bind() method will not immediately invoke/call the function instead it will return a copy of that function.
    - 2. ==> And later we can invoke the function using that copied function.
    - The bind method is also most similar to the call method like it will allow to pass reference for this keyword within its first argument.
    - And remaining comme seperated multiple arguments in similar way for the function.
*/


// Example.

const details = {
    city: "Madrid",
    pin: 431605,
};


function showDetails(message, symbol, extra){
    console.log(`${message} ${this.city} & code is ${this.pin}${symbol}`);
    console.log("Extra passed argument: ", extra);
};


// see here we are calling showDetails using the bind() method and passing the arguments.
// the bind mehtod will copy the showDetails() function intoinvokeDetFun variable.
const invokeDetFun = showDetails.bind(details, "Your address is", "!");

// then using that invokeDetFun we can invoke the funciton.
invokeDetFun();

// also if want extra arguments we can also pass while calling invokeDetFun() - but we must require to catch this extra argument within showDetails() funciton.
// see here for parameter extra we are passing the ":)" argument.
invokeDetFun(":)");







//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// Practice only with the following you will understand all three
let obj = {
  pin: 431605,
  area: 'somewhere',
};

function functMethods (age, city){
  console.log(this.pin);
  console.log(this.area);
  console.log(age, city);
  // return `${this.pin} - ${this.area} - ${age} - ${city}`
};

// Call
functMethods.call(obj, 23, 'Hyd');

console.log("\n");
// Bind
functMethods.apply(obj, [46, 'Pune']);

console.log("\n");

// Bind
let a = functMethods.bind(obj, 100, 'Mum');

a();