
// Basics :


// ==> What is Node.js ?

/*
    What :
    - Node.js provide runtime environment for javascript out side of a web browser.

    How :
    - Basically it use Google Chrome's V8 engine and libuv written in C and C++ Programs.
    - Both of these responsible for executing javascript code outside of a Web browser.

    Why :
    - We use Node.js for creating back-end servers or REST API servers.
    - Creating Full Stack applications (most used React/Angular use Node.js behind the scene and its npm for installing external packages).
*/








// ==> What is V8 Engine in Node.js ?

/*
    - It converts the javascript code to machine code so the computer can run the code.
    - V8 Engine act like the heart of node.js. Its main job is to execute our javascript code.
    - Basically it converts the javascript code to machine code and gives the CPU for execution.
*/








// ==> What is libuv ?

/*
    - Libuv works together along with Chrome's V8 engine under the hood of Node.js or bhind the scene.
    - Its main job is to manage the event loop and handle the Non-blockign I/O operations.
    - It is responsible why node.js handle multiple operations simultaniously without blocking.
    - Means if a asyn task taking time then libuv not allowed the execution to be wait there until that time taking task has been completed.
    - Meanwhile that task will be in progress it picks the next tasks from the pending queue and continue executing/handed over those to the thread for execution.
    - When that previous time taking task completed it will return its response and continue executing other pending tasks from the waiting queue.
*/










// What is Event Loop in Node.js ?

/*
    - It act like the backgroud task manager for Node.js
    - It takes the pending tasks one by one from the waiting queue and haned over those for the thread for execution.
    - Libuv manages or handle the event loop.
    - As node.js is a single thread(Both together V8 engine and libuv manage the single thread).
    
*/









// What is waiting queue ?

/*
    - Its a Waiting queue or callback queue or tasks queue.
    - Where multiple javascripts tasks are waiting till the main thread will be free and pick them one by one for execution.
    - Both V8 engine and libuv manages the waiting queue togeter.

    Note: The event loop will be maintained by libuv only and the waiting queue will be maintained by both of V8 and libuv.
*/









// What is Garbage Collection ?

/*
    - Its a auto process of free up the memory used by javascript programs which is no longer needed.
    - Behind the scene it uses such algorithm that does this.
*/








// Node.js is a single threaded or multi-threaded ?


/*
    - Node.js is a single threaded but it act like a multi-threaded platform.
    - Behind the scene it uses event loop and a non-blocking input/output model.
    - Means assume a tasks is taking more time for execution. Then node.js will not stays there until that task will bet completed.
    - It continuosly picks the next pending tasks from the waiting queue and executing them.
    - When that previous time taking tasks will be get completed it will return its response.
*/









// What is the difference between Node.js and Express.js ?


/*
    - Node.je is the run-time environment for javascript outside of a web-browser.
    - Where Express.js is a Framework for building back-end server.
*/







// Benefits of Express.js


/*
    - It simplifies the back-end development.
    - Provide a kind of complete structure like server, routes, controllers, middlewares, utils, etc. That helps develop back-end server easy. 
*/






// What is npm ?

/*
    - It is the pacnage manager for Node.js.
    - Basically its a repository or colleciton of thousands of open source packages or libraries that we can install into our application and able to use easily.
*/






// Package.json  - Contains all the information about application like application name, version, scripts, list of installed dependancy lists with their versions, etc.

// Package.lock.json  - Contains all the list of installed packages, their versions, their complete informations, and also it is responsible to install the related packages when we do npm install.

// node_modules  - Contains all the installed packages.










// What is the difference between dependancies and dev_dependancies ?


/*
    Dependancies - Are the list of core packages that are required when the application is running in production.
    npm i dep_name

    Dev_dependancies - Means the list of packages those are mainly required at the time of development.
    npm i dep_name  -D
*/









// What is NODE_ENV = 'development'  || 'production' and why we need this ?


/*
    - We need this key and value pair within our .env file.
    - In case some configurations we need at the time of development and we want to say those will be different on production.
    - For example :

    Our back-end api url

    const API_URL = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:5000/api' 
    : 'https://yourwebsite.com';

    fetch(`${API_URL}/users`);

    

    - Similarly for other configurations or settings while using installed dependancies this will be required.

    - On production this NODE_ENV will be set to 'production'.
    - We dont need to set it manually. When we do ==> npm run build  it automatically set it to 'prpduction'.

*/










// What is the difference between comonJS module and ES6 module ?


/*
    - Both are module systems in Node.js used for importing and exporting variables or funcitons.
    - The comonJs uses require() method for importing and used module.exports for exporting variables/functions.
      Example:
      const express = require('expres'); // importing something

      module.exports = details;  // exporting something.


    - Where on the otherhand ES6 modules uses import and export for importing and exporting statements.
      Example:
      You know about...

    - In pacakge.json file  for the "type" = "module" // menas ES6 module we can use in applicaiton if it is "common" means we have to use require() and module.exports.
*/










// What is Synchronous and Asynchronous programming ?


/*
    Synchronous Programming or Blocking:

    - It will exectue task one by one if a task will take time then it will wait until that task to be completed first.
    - Then only it will pick next pending task from the queue and execute that.

    Asynchronous Programming or Non Blocking I/O:

    - Means a non blocking I/O model - means without blocking the main flow.
    - If a task is taking time for completion then it will not wait until that thask to be completed.
    - Meanwhile that task is in uder process it will take another tasks from the waiting queue and continue executing them.
    - When that previous task will be get completed then it will return its result.
    - Means it will not wait a time taking task to be completed it picks new task from the waitin queue and continue executing them one by one.
*/



// Note: Also used another word like Synchoronous/Blocking   and   Asynchronous/Non-blocking. Remember above explanantion.















// What is Micro Task Queue and Macro Task Queue ?



/* 
    Microtask Queue :
    - It a high priority or like a VIP task queue. Node.js quickly complete task of this queue as current in hand task completed and before picking up any new pending task.

    For example: The process.nextTick() and Resolved promises are came under this.
    1. process.nextTick();   // execute this quickly as a VIP task.
    2. Promise.resolve().then(() => );   // Then as second priority Node.js will execute this.


    - These both are came under Microtask Queue.




    Macrotask Queue:
    - Macrotask queue is a common standard task queue.
    - Apart from the above two VIP tasks all are came under this.
    - Node.js will give priority for Micro task queue then to this task queue.

*/




// Example:

console.log('1. Sync code');


// Macrotask (Timer Queue)
setTimeout(() => {
  console.log('4. Macrotask: setTimeout');
}, 0);


// Microtask (Promise Queue)
Promise.resolve().then(() => {
  console.log('3. Microtask: Promise');
});


// Microtask (nextTick Queue)
process.nextTick(() => {
  console.log('2. Microtask: nextTick');
});











// V-I-M-P
// In which manner or phases event loop executes the tasks ?


// Ans: (Timers, Pending Callbacks, Idle/Prepare, Poll, Check, Close Callbacks).



//A] Timers Phase :

/*
    - Node.js checks the timer functions first implemented using setTimeout() and setInterval().
    - If the second provided timer delay within both the setTimeout() and setInterval() has been completed then first of all tasks it will executes their call-back funcitons.
      Example:

      setTimeout(() => {...code}, 0); // executes this
      or
      setInterval(() => {}, 3000);  // executes this as soon as the provided time delay will be get completed.
    
*/



// Explain something about other phases or say in this way Node.js Node.js gives priority to pending tasks from waiting queuue and handle or executes them one by one.










// V-I-M-P:

/*
    - There are two VIP tasks Node.js will execute them as the current in hand task will be get completed and before picking any upcoming pending task.

    1. process.nestTick();
    2. Resolved Promises;

    - You know about these two very well.

*/












// What is the difference between Callbacks, Promises, and async/await ?


/*
    Callbacks:
    - A function that has passed as argument to another funciton and depends on that function to be executed first.

    Promises:
    - Promises are the objects in javascript represent the success or failure a async operations.

    Async/await:
    - Its a cleaner way to resolve or deal with promises.
    - The async keyword placed before a function declaration.
    - The await keyword placed at the line before the promise or async operation we are dealing with. 
    - Basically await tells javascript to pause its execution here and look for result until the result will canme.
    - And when the result came return that.
*/






// What is the difference between setTimeout(), setImmediate(), process.nextTick(), and setInterval() ?


/*
    setTimeout():
    - Runs its callback function after the provided time delay.

    setImmediate():
    - Runs its callback function as the current in hand node.js task will be completed.

    process.nextTick():
    - Node.js treat this as a VIP task and as current in hand task will be completed before taking any task from the waiting queue it quicly executes it.

    setInterval():
    - setInterval() will continue execute its callback function again and again after the provided time delay. Until we cleare the interval.
*/











// What is callback hell in Node.js ?


/*
    In Javascript:
    - When multiple call-back functions are nestedly called within each other. Such situation is called or cause call-back hell.

    In Node.js:
    - When multiple call-back functions or async operations (like query database, reading a file, etc) are happened within each other then such situation is called or cause call-back hell.

    How can we avoid ?
    - By seperating callback funcitons.
    - By using Promises or async/await keywords.

*/


// For example how can we avoid call-back hell situation.

// Example using async/await keywords and try/catch blocks:

const fs = require('fs/promises');

async function readFiles() {
  try {
    const data1 = await fs.readFile('file1.txt', 'utf8'); // first async task
    const data2 = await fs.readFile('file2.txt', 'utf8'); // second async task
    const data3 = await fs.readFile('file3.txt', 'utf8'); // third this might be a query in DB.,etc.
    console.log(data1, data2, data3);
  } catch (err) {
    console.error('Error reading files:', err);
  }
}

readFiles();










// What is Back-pressure in Node.js ?

/*
    - Suppose huge memory consuming tasks are there, that cause slow down the event loop or execution.
    - In result cause the applicttion to be crashed.
    - Such situation is called back-presure.

    - Mostly Node.js will auto manage such situation.
    - If want manage manually then there are some built in methods are there using we can handle back-pressure kind of situation.
    - If asked about those methods say don't know about those.

*/



















// Express.js Topis:
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>




// What is Express.js ?

/*
    - Its a back-end frameword built on top of Node.js
    - For building relible and fast back-end server.



    How does it works ?

    - As a HTTP request came or when someone hits a API.
    - The app.use() middleware finds the proper route and hits it controller handler.
    - Then a proper response sent back in response.
*/







// A] Modules in Node.js

/*
    Built in Modules:
    1. FS Module
    2. Path Module
    3. OS Module.
    4. http.

    Modules for importing and exporting modules
    4. Import and export (Common and module)
*/





//1. fs module

/*
    - The file system(FS) module allows us to interact with file system to read, write, delete and manipulates files and directories.
*/





//2. Path module

/*
    - The Path module allows us to get and use file location pats.
    - Using path module we can get directory name - path.dirname(), extract extention of a file from file name like path.extname(), etc.
*/






//3. OS module

/*
    - The os module provides some methods to get or manipulate operating related information or things.
*/



//4. http module

/*
    - In order to create http servers. You know about it and did while setting up socket.io
*/























//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// What is app.use() in a node/express application?

/*
    - The app.use() used to inject or apply the middlwares to the entire back-end application before the actual api get called.
    - It will also used to register the routes within main index.js or server.js file of express server.
*/











// What are middlewares ?

/*
    - Middleware are the functions or handlers those are get executed before the actual controller handler of API.
    - It basically accepts three parameters (req, res, next).
    - After all buisiness logic of middle ware when we call the third parameter next() at the end.
    - Then only execution switch to the controller handler.
    - Otherwise if not caled next() it will hang there for foreever.
*/








// What is third parameter next() of a middleware.

/*
    - The next() is a third parameter of a api route middle ware. First one is req, res, and then next.
    - In that middleware after all the buisiness logic at the end if we do not called the next() then the actual api will not get called. The request will hang in this middleware for forever.
    - When we called next() at the end then the request will gose to actual api handler called after the middleware within a api route.
*/

















//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// ==> What is Non-Blocking I/O operations in Node.js    (operations like Qeurying or calling DB, Calling API's, etc) those are not block other tasks from execution.


/*
    - The single thread executes tasks one by one taking from event loop.
    - It take one task and should not wait untill that task finishes its execution.
    - Meanwhile that task has been executed it picks next task and execute that.This cycle continues.
    - When the previous task will completed its execution and the single thread will observe that and returns thats output. 
    - These are the non-blocking I/O operations with single thread in Node.js
*/




// Non blocking means which does not effect working functionalities of Node.js like async operations will take time to resolve but node.js thread contiue executing other tasks one by one.
// This is called non blocking I/O.














//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Event Loop Simple Example:


// Example:

setTimeout(() => console.log("Timer Task"), 0);
setImmediate(() => console.log("Immediate Task"));
process.nextTick(() => console.log('VIP Task'));




// In terminal

/*
    1. VIP Task         - Node.js gives higher priority to process.nextTick() for execution over setTimeout() and setImmediate(). So this will execute first. 
    2. Timer Task       - Then setTimeout() arrive in the queue and executed without a delay.
    3. Immediate Task   - Then setImmediate() will get executed.
*/









// A] What is process.nextTick() 

/*
    - The process.nextTick() will executed immediately after current executed task has finished before pick any other tasks. 
    - Basically it tells Node.js as soon as you finished current in hand task before taking any other quickly finish task inside process.nextTick() callback funciton.
*/




// B] What is setImmediate() 

/*
    - The code inside setImmediate(() => { ...code })'s call back function get executed as soon as current in progress task has been finished and after in background running tasks.
    - Basically it will give time to node.js like finish what are you doing right now, check for any pending background task and then run this right after.
    - It tells node.js relaxly, take your time, and execute me.
*/





// V-I-M-P: Example - you will understand how it works. - For your interview purpose as well.

// The two simple top and bottom console.log() get executed first.
// Then before any async operations like setTimeout and setImmediate it will run process.nextTick().
// Then it will execute resolved promise code 4th.
// Then setTimeout()
// 6. Then relaxly after no any inprogress task or before any pending in background task it will execute setImmediate()







// Practice the bellow examples write and run



// Node.js Event Loop practical examples:

// Example 1:
console.log("1. Synchronous - Start"); 


setTimeout(() => {
  console.log("5. setTimeout (Timer Phase)");
}, 0);


setImmediate(() => {
  console.log("6. setImmediate (Check Phase)");
});


// VIP Task 1
process.nextTick(() => {
  console.log("3. process.nextTick (Highest Priority Async)");
});


// VIP Task 2: Resolved promises after Promise.resolve() and using .then() or async/await
Promise.resolve().then(() => {
  console.log("4. Promise (Microtask)");
});

console.log("2. Synchronous - End");









// Example 2
const fs = require('fs');

console.log('1. Sync: Script Start');


setTimeout(() => {
  console.log('3. Phase 1 (Timers): Outer setTimeout');
  
  Promise.resolve().then(() => {
    console.log('4. VIP Queue: Promise inside Timer');
  });
}, 0);


fs.readFile(__filename, () => {

  console.log('5. Phase 4 (Poll): Inside fs.readFile');

  setTimeout(() => {
    console.log('9. Phase 1 (Timers): Inner setTimeout (Next Lap)');
  }, 0);

  // As here Node.js in hand and urgent tasks are completed then before to above it will first execute below setImmediate()
  setImmediate(() => {
    console.log('8. Phase 5 (Check): Inner setImmediate (Same Lap)');
  });

  process.nextTick(() => {
    console.log('6. VIP Queue 1: Inner nextTick');
  });

  Promise.resolve().then(() => {
    console.log('7. VIP Queue 2: Inner Promise');
  });
  
});

console.log('2. Sync: Script End');









// Example 3
console.log('1. Sync: Script Start');

async function testAsync() {
  console.log('2. Sync (Inside Async): Before await');
  
  // Even though it is "undefined", await pauses the function here
  // and puts everything below it into the Promise VIP queue!
  const res = await undefined; 
  
  console.log('5. VIP Queue (Promise): After await, res is', res);
}

testAsync();



process.nextTick(() => {
  console.log('4. VIP Queue (nextTick): Runs before await resumes');
});



Promise.resolve().then(() => {
  console.log('6. VIP Queue (Promise): Standard .then()');
});



setTimeout(() => {
  console.log('7. Phase 1 (Timers): setTimeout 0ms');
}, 0);


console.log('3. Sync: Script End');











// Example 4:

const fs = require('fs');

console.log('1. Start');

async function first() {
  console.log('2. First: Before await');
  await second();
  console.log('7. First: After await');
}

async function second() {
  console.log('3. Second: Synchronous body');
}

setTimeout(() => {
  console.log('9. Timer 1');
  
  Promise.resolve().then(() => {
    console.log('10. Promise inside Timer 1');
  });
}, 0);

setTimeout(() => {
  console.log('11. Timer 2');
}, 0);

first();

process.nextTick(() => {
  console.log('5. nextTick 1');
  
  process.nextTick(() => {
    console.log('6. Nested nextTick 2');
  });
});

Promise.resolve().then(() => {
  console.log('8. Outer Promise');
});

fs.readFile(__filename, () => {
  console.log('12. Poll Phase: File Read');
});

console.log('4. End');







// Must aware of process.nextTick() vs setImmediate() vs setTimeout()
















// Express.js Sections


//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// What are async operations ?
// How do you handle async operations in Node.js / Javascript ?


/*
    What are async operations:
    - The time taking tasks that Node.js run in back-ground (like calling DB, reading a file, calling third party api's, etc).
    - Meanwhile the async task running in back-ground Node.js will pick the other pending tasks from the queue and continue executing them.

    
    How do you handle asyn operations :
    - Simply using the ES6 async/await keywords features.
*/












// What is REST or RESTful API ?

/*
    - Its an architectural style used to develop API's that allows client and server to communicate over HTTP requests and response.
    - When client hits a REST api then only it will get invoked, perform operations, and return response.
*/









//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Different Types of middlewares in Express.js ?


/*
    1. Application Level Middlewares :
    2. Route Level Middlewares :
    3. Error Handling Middlewares :
*/



// Example:

app.use(express.json()); // Application level middleware
app.use(cors());        // Application level middleware 
app.use("/api/users", authMiddleware, userRoutes);   // authMiddleware is a route level middleware you know about.



// Error handling middleware : within main index.js or server.js

/*
    - In Express 5 if any error occured within the application at any layer and we called the next there and passed the error.
    - Then the following errorHandler middleware will catch that.
*/



const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: "Internal Server Error",
  });
};


app.use(errorHandler);











//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// What is the difference between app.use()  and  app.get() ?


/*
    - The app.use() you know about to apply application level middleware and register routes within main server index.js file.
    - The app.get() is used for handle a HTTP Get request for a route.
*/










//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Whate are req.params, req.query, and req.body ?



/*
    req.params:
    - Means within a api route after /:id what ever will be passed then it is the request params.
    - And it will catch within req.params.id   or   const { id } = req.params.


    req.query:
    - Means within the api route prefixes after question mark what ever has passed it will treat as req.query.
    - To pass we required after question mark the query name = the value.
    - In case of multipe we can seperate those with a & operator like  api/v1/users?page=1&limit=10

    - We will get this as const {page, limit} = req.query.



    req.body:
    - Means simply the incoming body or payload within a incoming request.
*/










//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// What is JWT Token ?


/*
    - Its a token based authentication system.
    - For protected API routes we will make mandatory to carry the JWT token within their header.
    - We will decode the JWT token and verify it.
    - If all goes well then only we will allow to procede and hit the actual API controller handler.
    - Otherwise send a error response like invalid jwt token kind of.


    To generate jwt token:
    - We can use Package "jsonwebtoken"
    - We will use   jwt.sigh({...user details}, process.env.JWT_SECRET_KEY, { expiresIn: "1h" - if required})

    To Decode and verify
    - We will use jwt.verify()  method from "jsonwebtoken".
    
    Example:
    const token = req.headers.authorization; or something   
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
*/
















//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// What is the difference between Access Token and Refresh Token ?



/*
    Access Token:
    - Means simply a JWT token.
    - We make mandatory to bring within API headers in order to access protected routes.
    - If want we can also put a expiration time within it.
    - After that time it will expires.


    Refresh Token:
    - Suppose in a scenario we don't want our application will get logged out.
    - Re-required to login again back using username and password.
    - Then with the login api response we will return two tokens
    1. Access Token : that will auto expires after a specified time.
    2. Refresh Token : that will never expires or stays a month or after a long time.

    - If we want to avoid the login back kind of situation. We will simply says our back-end application.
    - Like my access token has expired. Take this Refresh Token, decode it, Verify, and generate new Access token and give it back to me.

    - Means its main purpose will be re-generate the access token if it has expired.
    - Thats why it is called re-fresh token.
*/














//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// How do you securly store passwords in DB ?


/*
    - We will encrypt or hash the passwords then store into DB along with other details.
    - In order to has the passwords we can use "bcryptjs" npm package.
    Example:
    const hashedPassword = bcrypt.hashSycn(our_password, 10 (salt));


    - While verify the password or decode it
    const coparePassword = bcrypt.compareSycn(user_provided_password, db_hashed_password);
*/














//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// What is CORS ?


/*
    - Means to allow only specific origins those only can hit our back-end server or application.
*/


// Example:

/*
    app.use(cors({
        origin: "http://localhost:3000",  // mens to allow only this origin
                        OR
        origin: "*",  // mens to allow all origin
    }));
*/












//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// How do you improve performance of a Node.js application ?


/*
    - Use asynchronous, Non-blocking operations (like async/await, etc).
    - Optimized database queries. (if the current query taking time to get data).
    - Implement pagination for large database. (means we will load as they needed only - each time only 10 records etc).
    - Optimized external API calls. (if used in application)
*/










//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// What is Caching ?

/*
    - Caching means temporarily storing recently accessed data or response.
    - If again asked for the same data for same operation.
    - Then instead of fetching we might return from the cached data.

    Benefits:
    - Fast API Response.
    - Reduce database laod.
    - Better application performance.

    - For express.js application mostly used Redis for in memory caching.
    - And at the front-end we can use like react-query that will chached the previous api and its response. - You know about.
*/











// V-I-M-P
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// If a API is taking more time that expected then what will you do ?


/*
    - First I will analyze why that api is taking more time that expected.
    - Possibly reasons :
        1. Slow database query.
        2. External API is taking time to respond.
        3. Returning very large response.

    - Then I will do:
        1. Optimized Query
        2. Will do Caching if possible.
        3. From the response try to remove fields those are not needed.
*/













//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// What are background jobs in Node/Express.js ?


/*
    - Background jobs means apart from the HTTP request and response handling doing some actions by calling their handler in background.

    Example:
    1. Sending Emails
    2. Sending Notifications
    3. Generating Reports
*/










// Unit Testing  and  Integration Testing ?

/*
    - Unit Testing : Means we test only one specific component and its functionalities.
    - Integration Testing: Means we test multiple components and their functionalities together.
*/










// V-I-M-P
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// How will you debug a Node.js application ?

/*
    - I will see the logs in terminal (that will help to clarify in which api error was happened).
    - I will check the API response and status if it is failing then will go to the controller/service handler, test, see the logs, and resolve.
    - If possible to test the flow I can also use Debugger of VS-Code.
*/










// V-I-M-P
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// How do you manage different environments like dev, staging, testing, uat, prod, etc ?


/*
    - Generally I will maintain seperate configurations for dev, testing, uat, prod, etc. (like seperate .env cred for each).
    - I will maintain seperate Github branches and the code for different environments.
*/













//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// How would you manage large amount of data in a API ?

/*
    - I will generate paginations (send data with skip and limit).
    - I will use filters and sorting.
*/











// V-I-M-P
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// How do you handled third-party API calls in your project?


/*
    - I was will add proper error handling mechanism for that.
    - If possible I will implement re-try mechanism using conditional if(fail){... axios.post(again)}.
    - If still error then instead of revealing it to user will generate proper error message and status then return in api response.
*/
















// V-I-M-P
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// How do you handle multi-tenant application ?

/*
    - Multi-tenant means same application different clients will be able to access.
    - And their data also should be isolated to each individual user only.

    - For this (in term of PostgreSql) we can create different schemas.
    - Each schema will support to all the operation and features of our application.
    - Whenever new schema will be created at that time we will insert all the required tables also..
    - This allows new clients to generate their records and use our application from scratch.
    - We will implement such scenario within create new tenant api, Once the tenant/schema will be created we will insert the all the migrations into it.
*/












//V-I-M-P
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// What are Streams and Buffers ?


/*
    - When we are interacting with files or documents at the back-end then temporarily storing or holding them into RAM of our computer in form of Buffer or Stream.
    - Buffer or Strams are like binary kind of converted files and documents we are temporary store into RAM.

    - Example:
        1. Like dealing with pdf file or generating pdf files and sending in response or uploading files from front-end they will came in form of Buffer or streams.
        2. Another example is the uploaded files at the back-end before uploading it to S3 we can use multer storage (basically it use RAM behind the scene) and store our files in form of Buffer or streams.
            - Once upload done to S3 then we can clrear the Buffer.
*/





//Globals.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// What are globals in Node.js ?


/*
    - Globals are the built in variables or functions. We can use anywhere in Node.js or Javascript.
    - We dont neet to import them. We can directly use them.
    - For example console.log(), __dirname, __filename,
*/


console.log("Something"); // built in global function.


console.log(__dirname); // __dirname built in variable gives you the path of file currently executing.

console.log(__filename); // __filename built in variable gives you the full path with file name of file currently executing.












// What is process ?
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

/*
    - process is a global object. Its most common use case like for reading environment variables from a .env file.
    - process.env.MONGO_URL, process.env.SECRET_KEY, etc.
    - In order to use such we need to install dotenv npm package. Then when we invoked its dotenv.config() then we will be able to read environment variables from a .env file.
    - You better know about it.
*/












// V-I-M-P: What is rate limmiting ?
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/*
    - Rate limitting is a way when we want in a specific time only provided number of requests only can hit our back-end server.
    - In that period of time only that limitted requests can only will be able to hit the server.
    - We can achive this by using ==>  express-rate-limit   npm package.
*/




// Example : npm i express-rate-limit

import express from 'express';
import {rateLimit} from "express-rate-limit";

const app = express();

const generateRateLimit = rateLimit({
    // ... specify that time, limit for incoming requets, 
    message: "Too many requests from this IP - please try after (specified time above) mins later",
    statusCode: 500, // etc
});



// then using app.use we can apply rate limitter to our server.
app.use(generateRateLimit);













// What is Garbage Collection - means auto cleanup memory and its space from un-used variables.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/*
    - Garbage collection means auto cleanup memory spaces occupied by un-used variables, functions or data structures like Arrays/Objects.
    - This will be a auto process.
*/











// V-I-M-P
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// API Methods and their meanings  - like Get, Post, Put, Patch, Delete, etc.



/*
    - Basically with these methods we tell our back-end server like what kind of operation we are going to perform in this specific API.
*/ 




// A] GET  - Read or View or Fetch data from back-end server.

// B] POST - Create new records in the Database.

// C] PUT  - Completely replace all data or values of a existing record by using that record id or something.

// D] PATCH - Means we are not going to replace data or values or a existing record. Just want to replace only provided fields.

// E] DELETE - Delete a existing record permanently using that records id or something.












// V-I-M-P
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Different API response status and their meanings or usecases.


// 1] 200    - Means all good or Ok.
// 2] 201    - Means record created successfully.


// 3] 400    - Bad request.
// 4] 401    - Un-authorized - like who you are?


// 5] 500    - Internal server error.
// 6] 502    - Bad Gateway.



















// V-I-M-P - Node.js Senior level developer asked questions + system design questions.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


//Q1 - Node.js is a single threaded, how does it handle thousands of concorent requests or operations ?

/* Ans:
    - Node.js uses a Event Driven, Non-Blocking I/O model (as explained above).
    - It handle in such a way like When a request or operation came that includes async operations like(query database, reading a file, calling third party api inside) which takes time.
    - Then node.js thread will put such task for execution and does not wait until it finish. It picks up the next tasks from the queue and continue executing them one by one.
    - Once that previous async operation will completed then the thread observe that and return its response.
    - By using such non-blocking I/O model enable it to handle thousands of requests simultaneously.
*/






// Q2. What is the difference between process.nextTick() and setImmediate()?

/* Ans:
    - process.nextTick() treated like a VIP task by node.js. It executes it immediately after current inhand task completed and before pick any other pending task.
    - It executes process.nestTick() immediatly right after current in hand task completed.

    - setImmediate() like its gives time to Node.js like first complete in hand tasks, check for any other pending urgent async tasks, and then execute me.
*/








// Q3. How do you scale a Node.js/Express.js application horizontally accross multiple servers?
// OR How do you handle millions of incoming requests to your back-end application without crashing it ?

/*
    - Using Docker and kubernetes.
    - The Kubernetes using Docker creat multiple instances of our back-end application.
    - And it will automatically divert the incoming requests to the server instance that is less busy.
*/









// Q4. How do you structure a large-scale Express.js application codebase so it stays maintainable ?

/* Ans:
    - I will use a layered architecture or seperation concern.
    - Like I will seperate applications Routes, Controllers, Services, Models/Schemas, helpers, utils, etc. Into their seperate directories and files.
    - So the codebase will stays maintainable.
*/


// Note: Codebase means the complete collection of applications source code.








// Q5. How do you protect your server or api's from common web vulnerabilities ?

/* Ans.
    - We can configure CORS and strictly allow only trusted front-end domains.
    - We cab validate incoming req.body, req.queries, and payloads.
    - We can use npm's helmet package that help our application to protect from vulnerabilities. 
*/


// Note: Vulnerabilities means the weakness in website or server that helps the hackers to break or hack the application.








// Q6. What is the difference between Authentication and Authorization ? (like you are doing in your authMiddleware()).


/* Ans:
    - Authentication - means validating the user like who is requesting or trying to access.
    - You are doing this by decoding JWT token and then assigning the user to req.user = user.

    - Authorization - means like the role based access.
    - If we have implemented the role based access based on current logged_in user's role.
    - Then protecting actions or operations from performing and only allow to perform assigned actions.
    - This is called authorization.
*/





// V-I-M-P
// Q7. How do you securely implement JWT authentication on a Full-Stack Application ?


/*
    - Simply within a login API - after verifying user credentials - we will generate JWT token consisting the current logged in user's information + the JWT_SECRET_KEY stored in .env file.
    - Then within the response of login api along with logged in user's details. We will also send the generated JWT Token.
    - Then at the Front-End side we will consume or keep that JWT Token within browsers local or session storage.
    - Then while performing each operation later after. Within protected routes at the back-end we will make compulsary within req.headers mandatory to bring JWT Token.
    - To do this we can generate a authMiddleware at the back-end. That will get the token from headers then validate it.
    - And if all are good then by calling its third parameter Next() at the end we will move the execution to the controller handler of that API.
    - In detail you know....
*/








// Q8. What is the   N + 1 query problem and how do you solve it?


// Note: The  N + 1 means (one query for number of items (100 of items))

/* Ans:
    - We can solve such by using SQL JOIN's  or by putting their multipe id's using IN operator.
    - For example ... query  WHERE id IN(1, 2, 4, ...number of ids).
    - IN operator is used for putting multiple OR Conditions in a single way.
*/






// Q9. When do you chose WebSockets ?

/* Ans:
    - In a situation when we want two-way comunication system. To send (emit) and receive (on) notifications as soon as the specific event happens at any client or server side..
*/







// Q10. How do you manage Caching at the back-end application?

/* Ans:
    - Using a open source in-memory data store like Redis.
    - Like it will cach or remember the previous actions data.
    - If the same action for same requirement happens then for time saving it will return data from its cached data.
*/