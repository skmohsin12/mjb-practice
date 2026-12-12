/*
    Two types of conditional statements are there in JavaScript.
    1. If_else
    2. Switch case
*/

let hour = 19;

if(hour >=6 && hour < 12){
    console.log("Good Morning!")
}else if(hour >= 12 && hour <= 18){
    console.log('Good Afternoon!')
}else{
    console.log("Good Evening!")
}


console.log("\n")
const role = "user";

switch(role){
    case "admin":
        console.log("Hello Admin");
        break;
    
    case "user":
        console.log("Hello User");

        break;

    default:
        console.log("Hello Guest")
}



/** Similar greeting example */
switch (true){ // need to pass truthy value in order to switch execute if you pass hour only in that case default will execute
    case hour < 12 :
        console.log("Good Morning!");
        break;
    case hour >= 12 && hour < 17:
        console.log('Good Afternoon');
        break;
    case hour >= 17 && hour <= 20:
        console.log('Good Evening');
        break;
    default:
        console.log('Good Knight');
}




/*-----------------------------------------------------------------------------------------------------------------*/
console.log("\n");

// FOR LOOP
for(let i=0; i<5; i++){
    console.log("Hello World", i)
}


// Reverse FOOR LOOP
console.log("\n")
for (let i=5; i>=0; i--){
    console.log("Hello World", i)
}


// Print Even Numbers using for loop
console.log("\n")
for(let i=1; i<=10; i++){
    // if(i % 2){ OR
    if(i % 2 === 0){
        console.log("Even Number", i)
    }
}

// 2, 4, 6, 8, 10

//Print Even Numbers between 1 - 10 but using reverse foor loop
console.log("\n")
for(let i=10; i>=1; i--){
    if(i % 2 === 0){
        console.log("Even Number", i)
    }
}







// Revese an string using for loop or by iterating over it.
let str = 'maharashtra'
let revStr = ""

console.log("\n")
//using for loop
for(let i = str.length - 1; i >= 0; i--){
    revStr += str[i]
}

console.log(revStr)



// Capipalize first letter of each word in the given string.

console.log("\n")
let origionalString = "how are you my friend";

let words = origionalString.split(" "); // it will return an array like [ 'how', 'are', 'you', 'my', 'friend' ] = split from space within string and put it into an array.
let capitalizeWords = words.map((elem)=>{
    return elem.charAt(0).toUpperCase() + elem.slice(1)
}).join(" ")

console.log(returnedStr)

// same but using a for_of loop instead of .map :
let strr = 'how are you my friend';

let wordss = strr.split(" ");
let result = [];

for(let word of wordss){
  result.push(word.charAt(0).toUpperCase() + word.slice(1));
};

console.log('Result: ', result.join(" "));








console.log("\n")
// WHILE LOOP
let i = 0; // Initialization
while(i <= 10){
    console.log("Hello from While Loop", i);
    i++; // increment or decrement
};



console.log("\n")
// Reverse while loop
let j = 10;
while(j >= 1){
    console.log("Hello from reverse while loop", j);
    j--;
}








/*-----------------------------------------------------------------------------------------------------------------*/
// IN ORDER TO ITERATE OVER OBJECTS
/*
    1. FOR_IN Loop only
    2. Object.keys()
*/ 
// For_in loop for iterating over objects.

let obj = {
    name: 'abc',
    age: 20,
    id: 56,
    pin: 431605,
}

console.log("\n")
let keys = Object.keys(obj)
const iterations = keys.map((key)=> (
    console.log("keys==>", key, ":", obj[key])
))


console.log("\n")
for(let key in obj){

    console.log(key,':', obj[key])

    if(obj[key] === 431605)
    console.log(obj[key])
}




/*-----------------------------------------------------------------------------------------------------------------*/
// ITERATING OVER ARRAY's
/*
    - Over arrays we can iterate using both for_in and for_of loop or 
    - using array methods like .map, .find, .filter, etc.
*/

//Using For_of loop
console.log("\n")
let arr = [9, 8, 7, 6, 5, 4, 3, 2, 1];
for(let key of arr){
    console.log(key)
}



//Using For_in loop
console.log("\n")
for(let key in arr){
    console.log("from for_in", arr[key])
}




// Note: the main difference in both for_in and for_of loop if
// While doing with for(let key of arr)  - the key reference to the array elemts itself not index - if log(key) we will get array elements.
// While doing with for(let key in arr) - the key referenct to the index number in the Array arr - to access elements need to use bracket notation [].
// so if you do log like console.log(arr[key]) - then you will get the array elements.







/*-----------------------------------------------------------------------------------------------------------------*/
// BREAK AND CONTINUE KEYWORDS.

/*
    - Using Breack; keyword we can immediately jumb out of a loop or code_block.
    - Using Continue; keyword we can put execution continue.
*/


console.log("\n")
// Example of Breack; keyword

for(let i = 0; i <= 10; i++){
    if(i === 5)
        break;
    
    console.log('Using Breack keyword', i)
}



console.log("\n")
// Example of Continue; keyword

for (let i = 1; i <= 10; i++){

    if(i % 2 !== 0)
        continue;
    
    console.log("Even Numbers from continue", i)
}





// SIMPLE EXCERSICES
console.log("\n");
const findMax = (num1, num2) => {
    return num1 > num2 ? console.log(`${num1} is greater than ${num2}`) : num2 > num1 ? console.log(`${num2} is greater than ${num1}`) : console.log('Both are equal!')
}

findMax(30, 30)






console.log("\n");


//Fizz Buzz program

// By Mosh
//if divisible by 3 ==> Fizz
//if divisible by 5 ==> buzz
//if divisible by both 3 and 5 ==> FizzBuzz
//if Not divisible by 3 or 5 ==> input
//if provided number is an string or anything else appart from number then ==> Not a Number (NaN);


function FizBuzz(start, end){
    if(typeof start !== 'number' || typeof end !== 'number'){
        console.log('Given inputs are not numbers (NaN)')
    }

    for(let i = start; i <= end; i++){
        if(i % 2 === 0){
            console.log('Fizz');
        }else if (i % 3 === 0){
            console.log("Buzz");
        }else{
            console.log('FizBuzz');
        }
    }
}

FizBuzz(1, 20)

console.log("\n")
// OR By looping through

const findFZ = (num) =>{
    for(let i = 0; i <= num; i++){
        i % 2 === 0 ? console.log("Fizz") : i % 3 === 0 ? console.log("Buzz") : console.log("FizzBuzz");
    }
}

findFZ(50)




console.log("\n")

//Check Speed and give points to drivers

// if Speed Limit === 70  (OK)
// if Speed Limit > 70 then for each 5 KM 1 point to driver
// if speed > 120 - Licence suspended

// const checkSpeed = (speed) => {
//     let points = speed > 70 ? speed - 70 : 0;

//     if(speed === 70 || speed < 70){
//         console.log("Your speed is OK");
//     }else if(speed > 70 && speed <= 120){
//         console.log('Your points: ', Math.floor(points / 5));
//     }else{
//         console.log('Your licence is suspended!')
//     }
// }

// checkSpeed(181)

// OR

const checkSpeed = (speed) => {
  let points = 0;

  if(speed <= 70){
    console.log("Your speed is OK.");
  }else if(speed > 70 && speed < 120){
    let checkSpeed = speed - 70;
    points += Math.floor(checkSpeed / 5);
    console.log(`You got ${points} points!`);
  }else {
    console.log("Your licence is suspended!");
  };
};


checkSpeed(120);





/** Hoisting Example */
console.log("\n")

greet() // doing function hoisting here...

function greet(){
  console.log('Hello!')
};










console.log("\n")

// find truthy and falsy values from an given array and return count of truthy and falsy values:

const values = ["abc", undefined, 6, false, "", null, 8, 10, 0, NaN, "how are you"];


const findValues = (input) => {
  
  let truthyCount = 0;
  let falsyCount = 0;
  
  for(let key of input){
    
    if(key){
      console.log('Truty value: ', key);
      truthyCount += 1;
    } else{
      console.log('Falsy value', key);
      falsyCount += 1;
    };
  }
  
  console.log('Total Truty count: ', truthyCount);
  console.log('Total Falsy count: ', falsyCount);
};

findValues(values);




console.log("\n")

// Print only key value pair of string values of a object.
const movie = {
    actor : "abc",
    release : 1980,
    title: "pqr",
    rating: 4.5,
    director: "John Doe"
};


for(let key in movie){
  if(typeof movie[key] === 'string'){
    console.log(`${key} : ${movie[key]}`);
  };
};



// Or simply you can write logic using a for in loop

for(let key in movie){
  if(typeof movie[key] === 'string'){
    console.log(`${key} : ${movie[key]}`);
  };
};





console.log("\n")

//Calculate Grade

const marks = [55, 70, 80];

// if average 1-59 = F
// if average 60-69 = D
// if average 70-79 = C
// if average 80-89 = B
// if average 90-100 = A

const findGrade = (input) => {
  
  const total = input.reduce((acc, cur) => acc + cur);
  const average = total / input.length;
  
  console.log('Total: ', total);
  console.log('Average: ', average);
  
  return average <= 59 ? console.log('Grade: F') : 
    average >= 60 && average <= 69 ? console.log('Grade: D') :
    average >= 70 && average <= 79 ? console.log('Grade: C') :
    average >= 80 && average <= 89 ? console.log('Grade: B') :
    console.log('Grade: A');
};

findGrade(marks)




console.log("\n")

/*
    Program to draw bellow star triangle - depend on the provided number
    *
    **
    ***
    ****
    *****
*/


printStars(10)

function printStars(input){
    
  for(let i = 0; i <= num; i++){
    let stars = "";
    for(let j = 0; j <= i; j++){
      stars += "*";
    };
    
    console.log(stars);
  };
}





/*
    Program to draw bellow star triangle - depend on the provided number
    
    *****
    ****
    ***
    **
    *
*/

const drawStars = (input) => {
  
  for(let i = input; i >= 0; i--){
    let stars = "";
    for(let j = 0; j <= i; j++){
      stars += "*";
    };
    console.log(stars);
  };
};

drawStars(7)



/*
    Program to draw bellow star square pattern - depend on the provided number.
    
    *****
    *****
    *****
    *****
    *****
*/

const drawStarss = (num) => {
  for(let i = num; i >= 0; i--){
    let stars = "";
    for (let j = 0; j <= num; j++){
      stars += "*";
    };
    console.log(stars);
  };
};

drawStarss(7);



/*
    Program to draw bellow star square pattern - depend on the provided number.
    
      *
     ***
    *****
   *******
  *********
*/

const n = 5; // Number of rows

for (let i = 1; i <= n; i++) {
  let row = "";
  // Add leading spaces
  for (let j = 1; j <= n - i; j++) {
    row += " ";
  }
  // Add stars
  for (let k = 1; k <= 2 * i - 1; k++) {
    row += "*";
  }
  console.log(row);
}



/*
    Program to draw bellow star pyramid pattern - depend on the provided number.
    
      *
     ***
    *****
   *******
  *********
*/

const num = 5; // Number of rows

for (let i = 1; i <= num; i++) {
  let row = "";
  // Add leading spaces
  for (let j = 1; j <= num - i; j++) {
    row += " ";
  }
  // Add stars
  for (let k = 1; k <= 2 * i - 1; k++) {
    row += "*";
  }
  console.log(row);
}


/*
    Program to draw bellow hollow star square pattern - depend on the provided number.
    
    *****
    *   *
    *   *
    *   *
    *****
*/

const size = 5; // Side length

for (let i = 1; i <= size; i++) {
  let row = "";
  for (let j = 1; j <= size; j++) {
    // Print a star for the first row, last row, first column, or last column
    if (i === 1 || i === size || j === 1 || j === size) {
      row += "*";
    } else {
      row += " ";
    }
  }
  console.log(row);
}