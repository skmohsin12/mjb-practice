

// Definition
/*
   - Promise in Javascript is an Object represent eventual completion or failure of an asynchronous (asyn) operation.
   - Its a object in javascript.
   - There are three states of a Promise
     1. Pending.
     2. Fulfilled.
     3. Rejected.
   - Asyn(asynchronous) operations in javascript return promises.
   - 
*/



//Extra notes.
/*
   - Examples of async operations in Javascript.
   - Network Requests (API Calls).
   - Timer & delays (setTimeout() & setInterval()), etc.
*/ 

/*
  - Asynch Operations - a programming approach to run tasks in the background without blocking the remaining code execution.
*/



// Example of Promise
const fetchUsers = new Promise((resolve, reject) => {

   // assume it succeded
   let success = true;
   let data = {iid: 1, name: "John Doe"};

   if(success){
      resolve(data); // Or resolve('Success - promise resolved.)
   } else{
      reject("Failed to fetch users!");
   };
});


// To get data from the above promise will use .then() & .catch() blocks.
// The smae we can do simply using async/await instead of .then() & .catch() blocks - you know about it.
fetchUsers.then((res) => {
  console.log(res)
})
.catch((err) => {
  console.log(err)
});



// To consume or get results from a Promise will use

//.then((res) => res) - to consume the resolved promise result.
//.catch((err) => err) - to consume the rejected promise error.
//.finally(() => do something) - Execute a cleanup function in both above situations weather the promise is resolved or rejected.


// using async and await keyword of es6 features also we can resolve a promise.

// Example
const getData = async() => {
  try{
    const data = await fetchUsers;
    console.log(data);
  }catch(err){
    console.log(err);
  };
};

getData();



/*
  - When dealing with a single promise then to resolve it the above then, catch, etc or async and await keywords are usefull
  - Bun in a situation when dealing with multiple promises and want to resolve all them in a single call then we can use following methods.
*/







// A]  Promise.all()
/*
  - succeded when all promises called within it are resolved.
  - rejects immediately if a single promise within it failed. 
*/

// Example
Promise.all([task1, task2, task3]).then((res) => res).catch((err) => console.log(err));







// B]  Promise.allSettled()
/*
  - Its an alternate for Promise.all method.
  - It Never rejects even if some promises within it are failed.
  - (succeded or fullfilled when all promises within it are resolved.
*/

// Example
Promise.allSettled([task1, task2, task3]).then((res) => res).catch((err) => console.log(err));






// C]  Promise.any()
/*
  - succeded emediately when first or any promise get resolved.
*/

// Example
Promise.any([task1, task2, task3]).then((res) => res).catch((err) => console.log(err));









// D] Promise.race()  ?


/*
  - It resolve or reject immediately when any first async operation we are calling within it get resolve or rejected.
  - It immediately return its resolved result or in case if failed then its error.
*/






// E] Promise.resolve() : return already resolve promise

Promise.resolve("Instant Data").then((res) => console.log(res));




// F] Promise.reject() : return already rejected promise

Promise.reject("Instant Error").catch((err) => console.log(err))








// An example of multiple promises with promise.race()
const slowPromise = new Promise((resolve, reject) => {
    setTimeout(()=> resolve("Slow Promise"), 300);
});


const fastPromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve('Fast Promise'), 100);
});


Promise.race([slowPromise, fastPromise])
.then((res) => console.log(res))
.catch((err) => console.log(err));










/*********************************************************************************/

// Callback Hell:

// Callback Hell in Javacript is a situaton where multiple nested call-back functions are written inside each others.

// For Example:
// A fictional sequence within 1st functions callback function called others, and so on.
getUserProfile(userId, (user) => {
    getOrders(user.id, (orders) => {
        getOrderDetails(orders[0].id, (details) => {
            getShippingStatus(details.shippingId, (status) => {
                console.log("Status: ", status);
                // The nesting continues to grow deeper...
            });
        });
    });
});



// In term of Node.js

/*
  - A callback hell is a situation when multiple asynchronous (async) operations are called or nested within each other.
  - In term of Node.js just use word instead of callback function - asynch operations while explaining.
*/