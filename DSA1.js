
/** What will the out put of following equation */

// let eq = 1 < 2 < 3;   // return True

// console.log(eq)

// let eq2 = 3 > 2 > 1    // return False

// console.log(eq2)


/** Because behind the scene it will compare in memory 1 = for True and 0 = for False with the current number of equation */





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>




/** How to draw an table of any given number */

// const table = (num) =>{

//     for(let i = 1; i <=10; i++){
//         console.log(i * num)
//     }
// }

// table(2)







// Call-back Function
// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

/*
  - A function that has passed as a argument to another function and depends on that funciton to be executed or invoked first is called a callback function.
*/

function greet(funct){
  funct();
};

function sayHi(){
  console.log('Hi Admin...')
};


greet(sayHi); // within greet passing sayHi as callback function.




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



// Program to count the passed number how much time present in the provided Array.

const inputArray2 = [1, 2, 3, 4, 5, 6, 2, 1, 2, 1, 3];


const countIncl = (arr, num) => {
    let count = 0;

    for(let elem of arr){
        if(elem === num){
            count += 1;
        };
    };
    return count;
};

console.log('Result: ', countIncl(inputArray2, 1));






// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// W-A Function that will take two arrays if the element inside second array include in the first array then it will remove them from the first array and return array of remaining items.

const inputArray = [1, 2, 3, 4, 5, 6, 2, 1, 2, 1, 3];

const exclude = (input, exclude) =>{
    const excludedArray = [];

    for(let key of input){
        if(!exclude.includes(key)){
            excludedArray.push(key)
        }
    }
    
    return excludedArray;
}

console.log("Output of exclude: ", exclude(inputArray, [3, 2, 6]))








// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Bubble Sort.

// Sort given array without using any inbuild method or by iterating over it - or as solution we can use bubble sort technique.

let sortArr = [2, 6, 8, 20, 3, 26];

// outer loop to be run for each array element.
for(let i = 0; i <= sortArr.length; i++){

  // inner loop to swipe or compare two values every time until the array get sorted.
  for(let j = 0; j <= sortArr.length - 1; j++){

    // if condition for checking or comparing two numbers
    if(sortArr[j] > sortArr[j + 1]){

      // taking current elem temp;
      let temp = sortArr[j];
      sortArr[j] = sortArr[j + 1];
      sortArr[j + 1] = temp;
    };
  };
};



// In order to sort a Array in rev or descending order using buble sort method you know about it run loop revrse and the if condition.

let ffArr = [2, 6, 8, 20, 3, 26];

// all will remain same
for(let i = 0; i <= ffArr.length; i++){
    for(let j = 0; j <= ffArr.length - 1; j++){

      // just replace > to < in bellow if condition only
        if(ffArr[j] < ffArr[j + 1]){
            let temp = ffArr[j];
            ffArr[j] = ffArr[j + 1];
            ffArr[j + 1] = temp;
        };
    };
};

console.log('Rev Sorted Array: ', ffArr)



// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>




/** Calculate sum of an given Array */

// const sides = [20, 10, 20, 10]

//using for loop
// let sum = 0
// for(let elem of arr){
//     sum += elem;
// };

// console.log(sum)



//using reduce Array method

// let total = sides.reduce((acc, cur)=> acc + cur)
// console.log(total)





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>




/** How to calculate sum of an nested Array */

// const arr = [2, 4, 6, [10, [20, 30, [50]]]]
// const countSum = (arr) => {
//   const flatArr = arr.flat(Infinity);
//   let sum = 0;
  
//   for(let elem of flatArr){
//     sum += elem;
//   };
  
//   return sum;
// };

// console.log("Result: ", countSum(arr));




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Reverse a given String by applying loop */

// const revStr = (input) =>{

//     let str = ""
//     for(let i = input.length -1; i >= 0; i--){
//         str += input[i]
//     }

//     console.log(str)
// }

// revStr("maharashtra")




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Remove duplicates from given Array */

// const array = [1, 2, 3, 2, 3];

// const removeDup = (arr) =>{

//     let newArr = []

//     for(let ele of arr){
//         if(!newArr.includes(ele)){
//             newArr.push(ele)
//         }
//     }

//     return console.log(newArr)
// }

// removeDup(array)




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Print Maximum number from given Array */

// let arr = [4, 5, 66, 9, 200, 45];

/*By iterating over it*/
// let max = arr[0];

// for(let elem of arr){
//   if(elem > max){
//     max = elem;
//   };
// };

// console.log("Result: ", max);


// By using Math.max method
// console.log(Math.max(...arr))



// OR  Using reduce method
// const max = (item) => {
//   return item.reduce((acc, cur) => (acc > cur ? acc : cur));
// };

// console.log(max(arr));



        
/** Print Minimum number from the given Array */





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Find and count vowels from a given string */

//first declare an array of vowels to compare with
// const vowels = ["a", "e", "i", "o", "u"]

//declare an variable to count vowels
// let count = 0
// let detVow = [];

// const findVowels = (str) => {
//   let countVovles = 0;
//   let detVow = [];
  
//   for(let i = 0; i <= str.length; i++){
//     if(vowels?.includes(str[i])){
//       countVovles++;
//       detVow?.push(str[i]);
//     }
//   };
//   console.log("Vowels found: ", countVovles);
//   console.log("Detected: ", detVow);
// };


// findVowels("maharashtra");
// findVowels("how are you my friend");

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Find the given string is an palindrome or not means from both side its same RACECAR - MADAM*/

// const findPalindrome = (str) =>{
//     let revStr = str.split("").reverse().join("")

//     return revStr === str ? console.log("Palindrome String") : console.log("Not an Palindrome String")
// }

// findPalindrome("RACECAR")

// OR

// const spltdStr = str.split("");

// let revStr = '';

// for(let i = spltdStr.length - 1; i >= 0; i--){
//     revStr += spltdStr[i];
// };

// console.log(`${str === revStr ? 'Given string is a palindrome' : 'Given string is not a palindrome'}`);


/** If the given input is an number */

// const isPalindrom = (item) =>{
    
//     let check = item.toString().split("").reverse().join("")

    // let check = +item.toString().split("").reverse().join("")  //here the plus + operator is used to convert string to number

//     return item === check ? console.log("Input is Palindrom") : console.log("Input is not Palindrom")
// }

// isPalindrom(123)




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/** Return key value pair those which are mathing with Pass value from the given object */

// const obj = {
//     java: "pass",
//     python: "fail",
//     css: "pass",
//     html: "fail",
//   };


//   const findPass = (input) =>{

//     let passObj = {}

//     for(let elem in input){

//         if(input[elem] === "pass"){
//             passObj[elem] = input[elem]
//         }
//     }
//     return passObj
    
//   }

//   console.log(findPass(obj))





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/** Another usecase of split() method - like you did in Ecard project for manupulating Date */

// const str = "assjsjaTalsjdljad"
// console.log(str.split("T"))              //--> it will split from capital T
// o/P :- [ 'assjsja', 'alsjdljad' ]





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/** Program to generate fibonacci series */
// Fibonacci Series - means 0, 1, 1, 2, 3, 5, 8, 13, .... and so on. Always starts from 0 & 1.

// const genFib = (num) => {
//   const fib = [0, 1];
  
//   for(let i = 0; i <= num; i++){
//     fib?.push(fib[i] + fib[fib?.length - 1]);
//   }
  
//   return fib
// };

// console.log(genFib(10))



// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Program to find given string is an anagram or not */

// Anagram means an word that can be made by rearranging all the letters of another word but each letter should repeat once.
// For example - anagram   and   nagaram

// const findAnagram = (a, b) =>{
//     let first = a.split("").sort().join("")
//     let second = b.split("").sort().join("")

//     return first === second ? console.log("Given string is an Anagaram") : console.log("Given string in not an Anagram")
// }

// findAnagram("anagram", "nagaram")




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/** Program to draw following pattern */

/* 
        *****
        *****
        *****
        *****
        ***** 
*/


const drawStars = (num) => {
  
  for(let i = 0; i <= num; i++){
    let stars = "";
    for(let j = 0; j <= num; j++){
      stars += '*';
    };
    
    console.log(stars);
  };
};

drawStars(5);



// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/** Program to draw an left triangle star pattern */

/* 
    *
    **
    ***    
    ****
    *****
    ******
*/

const dstars = (num) => {
  
  for(let i = 1; i <= num; i++){
    let stars = "";
    for(let j = 1; j <= i; j++){
      stars += "*";
    };
    console.log(stars);
  };
};

dstars(5);



// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Program to draw an downwar driangle */

/* 
    ******
    *****
    ****
    ***    
    **
    *
*/

const drStars = (num) => {

  // this outer will be reverse loop
  for(let i = num; i >= 0; i--){
    let stars = "";
    
    // this inner will be positive loop
    for(let j = 0; j <= i; j++){
      stars += "*";
    };
    console.log(stars);
  };
};

drStars(5);



// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** ALPHABET PATERN PROGRAMS */
/** There are seperate ASSCI codes for each letter - for example Capital A = 65  to Capital Z = 90 - 
* Similarly, small  a = 97  to  small  z = 122 */

/** Write program to draw  triangle of capital letter as follow */

/* 
                A
                A B
                A B C
                A B C D
                A B C D E
*/

// let count = 5;
// let str = ""

// for(let i = 0; i <= count; i++){
//     for(let j = 0; j <= i; j++){
//         str += String.fromCharCode(65 + j)
//     }

//     str += "\n"
// }

// console.log(str)



// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Write program to draw  triangle of capital letter as follow */

/* 
                ABCDE
                ABCD
                ABC
                AB
                A
*/

// let count = 5;
// let str = ""

// for(let i = 0; i <= count; i++){
//     for(let j = 0; j < count - i + 1; j++){
//         str += String.fromCharCode(65 + j)
//     }
//     str += "\n"
// }

// console.log(str)





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Program to replace first letter of Each word or Capitalize first letter of each word from a given string */

let str = 'how are you my friend';

// let splitedStr = str?.split(" ");

// let arr = [];

// for(let elem of splitedStr){
//   let newElem = elem?.charAt(0)?.toUpperCase() + elem.slice(1);
//   arr.push(newElem);
// };



// console.log(arr?.join(" "))


// OR

// let splitedStr = str.split(" ");

// let res = "";
// for(let elem of splitedStr){
//     res += elem.charAt(0).toUpperCase() + elem.slice(1) + " ";
// };

// console.log('Result: ', res);







// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// Program to capitalize last letter of each word


let newStr = 'how are you my friend';

let newWords = newStr.split(" ");


let newStr2 = newWords?.map((elem) => {
    // elem.slice(0, -1) - giv us letters of each but by excluding last word example: (ho, ar, m, frien)
    // elem.slice(-1) - will give last letter of each word like (w, e, u, y, d);
    return elem.slice(0, -1) + elem.slice(-1).toUpperCase() + " ";
});

console.log('Check: ', newStr2.join(" "));



// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/** Program to remove the number which is not divisible by 2 from the given Array */

// let arr = [1, 2, 34, 6, 8, 5, 6, 7, 4]

let result = [];

for(let elem of arr){
  if(elem % 2 !== 0){
    result.push(elem);
  };
};


console.log(result);





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/** Print all properties of an object and try to print whose type is only string from the given object... */

// let details = {
//     name : "abc",
//     city : "xyz",
//     age : 20,
// }


// const showObjProperties = (obj)=>{

//     for(let elem in obj){
        
//         //printing all properties
//         console.log(elem, obj[elem])

//         //printing properties having string type
//         if(typeof obj[elem] === "string") console.log(elem, obj[elem])
//     }
// }

// showObjProperties(details)



// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/** Calculate average of an given array */
// average means the total or sum of array devide into how many elem an array have if [ 10, 10, 10] - here total is 30 / 3. 
// because array has 3 elements only


const marks = [80, 80, 50, 10];

let sum = 0;
let sub = marks?.length;

for(let elem of marks){
  sum += elem;
};

let avg = sum / sub;
console.log("Total marks: ", sum);
console.log('Average: ', avg.toFixed(2))





/** changing or adding key value pairs within an object */

// const obj = {
//     radius : 2,
// }

// using dot notation
obj.radius = 4;

obj.length = 36;

// using square bracket notation 
obj['radius'] = 6;

obj['diameter'] = 18;


console.log(obj);





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
/** From the given array if the sum of all previous item === to the last item of the array then return true else false*/ 

/** For Example, 
 * let arr = [1, 6, 4, 2, 3, 16]
 * 1 + 6 + 4 + 2 + 3 = 16 ==> true
 * 
 * let arr = [1, 6, 4, 18];
 * 1 + 6 + 4 = 11 not 18 (last element) ==> then false
 */


// let arr = [1, 6, 4, 2, 3, 16];

// let lastElem = arr[arr?.length - 1];

// let sum = 0;

// for(let i = 0; i <= arr.length - 2; i++){
//   sum += arr[i]
// };


// if(lastElem === sum){
//  console.log(true) 
// }else {
//  console.log(false)
// };





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// V-I-M-P
// Chek how many time the elements appear in a given array OR 
// check or count occuerence of each element how many time in a given array ?

let arr = [1, 2, 3, 2, 4, 1, 5, 1, 4];

let occ = {};

// iterate over array;
for(let elem of arr){
    // console.log(elem); // you will get each arr elements

    // Agar occ me arr elements ke key exist nahi hai to add kare by assigning zero to each as 1=0, 2=0, etc
    if(!occ[elem]){
        occ[elem] = 0;
    }

    // haya agar same elements second time aya to increment previous + 1;
    occ[elem] += 1;
};

console.log("Result: ", occ);






// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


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


// using a recurring function
const printKeys = (obj) => {
    for(let key in obj){

        // if the key value has a nested object then call the printKeys() function again within its body
        // and this for loop run once again and iterate over the nested object
        if(typeof obj[key] === 'object'){
            printKeys(obj[key]);
        } else{
            // simply print the key value pair 
            console.log(key, " : ", obj[key]);
        };
    }
};

printKeys(details);



// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Find largest and smallest number from a given array.

let arrr = [10, 4, 25, 1, 99, 34, 200, 0, 350];


// Simply by sorting the array
let sortedArr = arr.sort((a, b) => a - b);
const largestValue = sortedArr[sortedArr.length - 1];
const smallestValue = sortedArr[0];

console.log('Largest Value: ', largestValue);
console.log('Smallest Value: ', smallestValue);


// OR By iterating over the array;

// let largest = arr[0];
// let smallest = arr[0];

// for(let elem of arr){
//   if(largest <= elem){
//     largest = elem;
//   }else {
//      smallest = elem;
//   };
// };

// console.log('Lasgest: ', largest)
// console.log('Smallest: ', smallest)




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// Convert the array into object and also use id's of the nested objects and assign its whole object to each



const users = [
  {id: 1, name: "abc"},
  {id: 2, name: "pqr"}
];

// here how we have converted or taken the wrapper as a Object.
let obj = {};

for(let elem of users){
  // we are adding id's as key and assigning the objects as their values into obj.
  obj[elem.id] = elem;
};

console.log('Result: ', obj);




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// In the given array how many times the elements occured return in form of object and also return the count of each occurance.
// For example for following array o/p: { a: 3, b: 2, c: 1 }

let occArr = ['a', 'b', 'a', 'c', 'b', 'a'];

let obj = {};

for(let elem of occArr){
  if(!obj[elem]){
    obj[elem] = 1;
  }else {
    obj[elem] += 1;
  };
};

console.log(obj)

// or 

let freqObj = {};

for(let elem of occArr){
  // freqObj[elem] = 1; 
  if(freqObj[elem]){
    freqObj[elem] ++; // here we are checking if already exist the for this second thime increment by 1.
  } else{
    freqObj[elem] = 1; // here if not exist then initialize with 1.
  };
};

console.log('Result: ', freqObj);




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Flat array using a recursive function and without using .flat(Infinity)
let arr = [3, 4, 6, [3, 2, [6, 8], 9], 10];


// Using a recursive function

const flatArr = (value) => {
  let newArr = [];
  
  for(let elem of value){
    if(Array.isArray(elem)){
      newArr.push(...flatArr(elem));
    } else{
      newArr.push(elem)
    };
  };
  
  return newArr;
};


console.log("Result: ", flatArr(arr))




// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// from a given string find out each character how many times appear

let str = 'how are you my friend';

let obj = {};

for(let i = 0; i <= str.length - 1; i++){

  // In order to exclude empty spaces wrap all the logic inside a loop

  if(str[i] !== " "){
    if(!obj[str[i]]){
      obj[str[i]] = 1;
    }else {
      obj[str[i]] += 1;
    };
  };
};

console.log('Result: ', obj)





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Swap the values of two variables without using a alternate variable - using destructuring we can easily do that.

let a = 10;
let b = 20;

[a, b] = [b, a]


console.log(a, b) // o/p: 20 10





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// from the given array find the difference between its largest number and smallest number


// let arr = [2, 4, 20, 8, 16, 22, 3];

// let largest = arr[0];
// let smallest = arr[0];


// for(let elem of arr){
//   if(elem > largest){
//     largest = elem;
//   };

//   if(elem < smallest){
//       smallest = elem;
//     };
//   };
// };


// const diff = largest - smallest;

// console.log('Result: ', diff);





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// From the given array find the very middle element.

let arr = [2, 4, 20, 8, 16, 22, 3];

let midElem = Math.floor(arr.length / 2);

console.log('Mid Elem: ', arr[midElem]);







// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Find the longest word in a given string

let str = "I love javascript programming";

let splitedStr = str.split(" ");

let longest = "";

for(let elem of splitedStr){
  if(elem.length > longest.length){
    longest = elem;
  }
};

console.log('Result: ', longest);






// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Pure Function and Impure Function

// Pure Function ===> Function that return same output based on same input - these are predictable.

// Impure Function ==> Is a function that depends on its outer variables - these are unpredictable.



// Example - Pure function - predictable and strictly rely on its parameters like a and b in bellow.

function pureAdd(a, b){
  return a + b;
};

pureAdd(2, 4); // O/p: 6


// Example - Impure function.

let total = 2;

function addImpure(a){
  return total += a;
};


addImpure(6); // O/p: 8





// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Program to find two largest numbers from a given array.

let fArr = [10, 4, 20, 6];

// first sort the array using Bubble Sort mehtod.

for(let i = 0; i <= fArr.length; i++){
  for(let j = 0; j <= fArr.length - 1; j++){
    if(fArr[j] > fArr[j + 1]){
      let temp = fArr[j];
      fArr[j] = fArr[j + 1];
      fArr[j + 1] = temp;
    };
  };
};

console.log("Largest Num: ", fArr[fArr.length - 1]);
console.log("Second Largest Num: ", fArr[fArr.length - 2]);










// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Copy given Object without reference.



const obj1 = {name: "John Doe", age: 30};

const obj2 = {...obj1}; // Shallow copy using spread operator

const obj3 = structuredClone(obj1); // Deep copy even if object have nested properties should not get effected.



obj2.name = "Jane Doe";

console.log(obj1.name) // O/p: "John Doe" - because we have changed for obj2 using spread operator at above line no. 1073. So at line no 1075 obj2's name will be get changed only.








// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Rotate the given array or just bring last elem (5) to first position without using any inbuild method

// OR - just bring the last array element at the first position and shift the remaining to the right but without using any inbuild methods

let ipArr = [1, 2, 3, 4, 5];

let ipResult = [];

// first push last elem
ipResult.push(ipArr[ipArr.length - 1]);

//Within result put last element at 0th index
ipResult[0] = lastElem;

// then remaining item but skip last elem
for(let i = 0; i <= ipArr.length - 2; i++){
  ipResult.push(ipArr[i]);
};


console.log("Result: ", ipResult);








// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// find most repeated elem from the given array

let arr = [5, 1, 5, 2, 5, 3];

let mostRepeatedElem = arr[0];
let repeatedCount = 0;


// Outer Loop.
for(let i = 0; i <= arr.length; i++){

    let repeated = 0;
    for(let j = 0; j <= arr.length - 1; j++){
        if(arr[i] === arr[j]){
            repeated++;
        };
    };

    if(repeated > repeatedCount){
        mostRepeatedElem = arr[i];
        repeatedCount = repeated;
    };
};

console.log('Result: ', mostRepeatedElem);











// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



// Move all the zeros to the end

let arr = [0, 1, 0, 3, 12];


// With simple way using two extra array's
let zeros = [];
let newArr = [];

for(let elem of arr){
    if(elem === 0){
        zeros.push(elem);
    }else {
        newArr.push(elem);
    };
};

let resultArr = [...newArr, ...zeros];

console.log('Result: ', resultArr);



// The same using two pointer approach - means without taking additional arrays modifying existing array only

// We can do this using bubble sort kind of approach

for(let i = 0; i <= arr.length; i++){

  // just here keep j < arr.length - 1 - if you keep j <= arr.lengh - 1 (you will meet with a error)
    for(let j = 0; j < arr.length - 1; j++){
        if(arr[j] === 0){
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        };
    };
};


console.log('Result: ', arr);





// In order to move all the zeros to the begining.

for(let i = 0; i < arr.length; i++){
    for(let j = 0; j < arr.length - 1; j++){

        // just here put arr[j + 1] only - instead of arr[j].
        if(arr[j + 1] === 0){
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        };
    };
};


console.log('Result: :', arr);







// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



// find the first non repeating character from the given string

let input = "aabbcde";

const firstNonRp = (str) => {
    let occ = {};

    for(let char of str){
        if(!occ[char]){
            occ[char] = 1;
        }else {
            occ[char] += 1;
        };
    };

    for(let key in occ){
        if(occ[key] === 1){
            return key;
        }
    };

return null; // if all characters are repeated

};


console.log('Result: ', firstNonRp(input));








// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// move zero to the last position 

let arr = [0, 5, 3, 6, 8];


let keepZero = arr[0];

let newArr = [];

for(let i = 1; i <= arr.length - 1; i++){
    newArr.push(arr[i]);
};

newArr.push(keepZero);

console.log('Result: ', newArr);




// You can also do this using two pointer approach






// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Implement debaunce and show with example in plane javascript:


/*
  - Debaunce means simply delaying execution of something for a specific time.
  - Means execution of that will be happen when the provided time delay will be finished.
*/ 




// Example:


const handleSearch = (txt) => {

    const delay = setTimeout(() => {
        console.log(txt);
    }, 3000);
};


handleSearch("Hi");















// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// Find the missing number from the given array

const inpArr = [1, 2, 4, 5, 6];

const findMissing = (arr) => {
  let misNum = 0;

  for(let i = 1; i <= arr.length - 1; i++){
    if(!arr.includes(i)){
      misNum = i;
    };
  };

  return misNum;
};


console.log('Missing Number: ', findMissing(inpArr));














// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Find duplicate elements in an array

const numbers = [1, 2, 3, 2, 4, 1, 5];

let uniqueEle = [];
let dupEle = [];

for(let elem of numbers){
    if(!uniqueEle.includes(elem)){
        uniqueEle.push(elem);
    }else {
        dupEle.push(elem);
    };
};


console.log('Dup Elem: ', dupEle);











// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Find the second-largest number

const numbersArr = [10, 20, 40, 30, 50];


// Sort the array

for(let i = 0; i <= numbersArr.length; i++){

    for(let j = 0; j <= numbersArr.length - 1; j++){
        if(numbersArr[j] > numbersArr[j + 1]){
            let temp = numbersArr[j];
            numbersArr[j] = numbersArr[j + 1];
            numbersArr[j + 1] = temp;
        };
    };
};



const secondLargest = numbersArr[numbersArr.length - 2];

console.log('Result: ', secondLargest);
















// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// Find the non-repeated character in a given string

let strr = "aabbcdde";

let splitedStrr = str.split("");
let occStr = {};

for(let char of splitedStrr){
    if(!occStr[char]){
        occStr[char] = 1;
    }else {
        occStr[char] += 1;
    };
};


let res = 0;
for(let key in occStr){
    if(occStr[key] === 1){
        result = occStr[key];
    };
};


console.log('Result: ', res);
















// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Find palindrome from the given string

let strrr = "abc madam xyz";

let words = strrr.split(" ");

let palindromeStr = "";

for(let elem of words){
    let revWord = elem.split("").reverse().join("");

    if(elem === revWord){
        palindromeStr = elem;
    };
};

console.log('Result: ', palindromeStr);









// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// Rotate the given array by provided position

// For example if 2 provided then 1, & 2 will move to last position in the given array
// if provided 3 then 1, 2, 3 will move to last: [ 4, 5, 6, 1, 2, 3 ]

let arr = [1, 2, 3, 4, 5, 6];


const rotateArr = (num, arr) => {

    const slicedArr = arr.slice(0, num);

    const remaining = [];

    for(let i = num; i <= arr.length - 1; i++){
        remaining.push(arr[i]);
    };

    const result = [...remaining, ...slicedArr];

    return result;

};

console.log('Result: ', rotateArr(3, arr))









// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// What will be the result

const number = {
    x: 1,
    y: 2,
    sum(){
        return this.x + this.y;
    },
};


const reslt = number.sum;

console.log('Check: ', reslt());  // it will print NaN - Because in sum() method it will treat this.x and this.y as undefined.




// To resolve this we have to call sum using Bind() method and pass number as its first argument.
// You know purpose of Bind() - how it works.

const reslt2 = number.sum.bind(number);

console.log(reslt2()); // Now it will pring 3.





// What will be the result Questions
// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



console.log([] == {}); // false
console.log([] == []); // false
console.log({} == {}); // false




console.log("5" + 2); // 55 - concatenation happen only in case of addition string + number

// in case of remaining all mathematical calculations will be happen
console.log("5" - 2);  // 3
console.log("5" * 2);  // 10
console.log("5" / 2);  // 2.5





console.log(true + true);   // 2
console.log(true + false);  // 1
console.log(false + 10);   // 10
console.log(+"100");   // 100  // it will convert string 100 to number.






console.log(typeof null);  // Object
console.log(typeof []);    // Object
console.log(typeof {});    // Object
console.log(typeof NaN);   // Number





console.log([1, 2, 3] + [4, 5, 6]);

// Additon of two array covert both of them to string.
// O/p: 1, 2, 34, 5, 6




console.log(typeof typeof 10);  // O/p: string

// Why ?

// It will do frist typeof 10 --> "number"
// then  typeof "number" -->  "string"















