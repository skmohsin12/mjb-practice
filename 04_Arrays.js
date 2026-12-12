
/*
    - Arrays and Objects are data structures in JavaScript - used to put or hold data.
    - Objects are stored data in a form of key and value pairs.
    - Where Arrays can store data or elements individually and each element have a unique index number. Wen can also use that index number to access an particular array element.
*/



// ARRAYS

const check = [1, 2];
console.log("typeof check ==>", typeof check)  // this will log Object in console.
console.log("\n")
console.log("Actual Array ==>", check)  // Actual Array before applying any array methods
console.log("\n")






/******************************************************************************************************************/

// ADDING ELEMENTS IN AN ARRAY.
/*
    To add elements in an array we have 
    - Unshift()
    - Push()
    - Splice ()    - Splice() used for both adding or removing elements from an Array.
*/





// A] Unshift()
// unshift() can add one or more elemnts into array but from 0th index or at the begenning.


const arr1 = ["a", "b"];


arr1.unshift(3, 4)         // we are adding two elements at the beggining
console.log("By unshift() ==>", arr1)
console.log("\n")





// B] Push()
// push() can add one or more elements into array but at the last index or at the end of an array.


arr1.push(6, 4, 7)
console.log("By push() ==>", arr1)
console.log("\n")





// C] Splice()
// Using splice method we can add or delete items as well at any position within an array.
// Splice will take three parameters like splice(start_index, number of how many delete, ...items that want to add)

arr1.splice(2, 0, "added1", "added2")
console.log("Added by Splice() ==>", arr1)




console.log("\n")






/******************************************************************************************************************/

// REMOVING ELEMENTS FROM AN ARRAY.
/*
    To remove elements from an array we have 
    - Shift()
    - Pop()
    - Splice ()    - Splice() used for both adding or removing elements from an Array.
*/


// A] Shift()
// Removes one elements from the begening point or from the 0th index of an Array.
// It removes first element and return it - if do console.log() you will see the removed first item.


arr1.shift()
console.log("Removed first item using shift() ==>", arr1)



console.log("\n")



// B] Pop()
// Removes one element from the end or at the last index of an Array.
// It removes last element and return it - if do console.log() you will see the removed last item.

arr1.pop()
console.log("Removed last item using pop() ==>", arr1)



console.log("\n")




// C] Splice()
// Splice also used to remove or delete array element after the provided start index
// splice(start_idex, that number of element that want to delete)

arr1.splice(1, 2)
console.log("Deleted two items using Splice() ==>", arr1)



console.log("\n")









/******************************************************************************************************************/

// FINDING ELEMENTS IN AN ARRAY.
/*
    To find elements in an array we have 
    - Find()
    - Includes()
    - IndexOf()
    - LastIndexOf()
    - FindIndex()
*/




// A] Find()
// The find runs its callback function for each array element and returns the element which has matched the find condition - search will be stoped and remaining other elements will be ignored.
// If any of the array elements does not match the find condition - then it will return undefined.
// With the help of find() - we can also iterate over array of objects.


const arrayForFind = [8, 6, 5, "a", 'b', 4];
const result1 = arrayForFind.find((e)=> e === "a")
console.log("Checking result using find() ==>", result1)


console.log("\n")
console.log("Undefined if not matched using find() ==>", arrayForFind.find((e) => e === "jk"))


console.log("\n");

const arrayForFind2 = [
    {id: 1, name: 'a'},
    {id: 2, name: 'b'}
]

const result2 = arrayForFind2.find((item)=> item.id === 2);
console.log("Checking result for Array of Objects using find() ==>", result2)  // it will return matching object.

console.log("\n")


// B] Inclueds ()
// It will return true or false if the element exist in the Array - if not return false


console.log("Checking if the elements exist in the Array or not using incluedes() ==>", arr1.includes('b'))
console.log("\n");
console.log("Geting false if element not exist in the Array using includes() ==>", arr1.includes("ib"))



console.log("\n");




// C] IndexOf()
// IndexOf() method return the index number of passed element if it exist in the Array.
// If the passed element not exist in the Array then it will return -1


console.log("Get index number using indexOf() ==>", arr1.indexOf(6))
console.log("\n")
console.log("Get -1 using indexOf() if passed elemetn not exist in Array ==>", arr1.indexOf("c"))  // it will return -1






// D] LastIndexOf()
// It will return the last index number of the provided element 
// If the element does not exist in the Array similarly it will return -1


console.log("\n");
console.log("Getting last index nuber using lastIndexOf() ==>", arr1.lastIndexOf(4))
console.log("\n");
console.log("Get -1 using lastIndexOf() if passed elemetn not exist in Array ==>", arr1.lastIndexOf("j"))  // it will return -1







console.log("\n");











/******************************************************************************************************************/

// EMPTY UP AN ARRAY.

//  In order to empty up an array we have following ways.

let arrForEpty = [1, 2, 3, 4, 5, 6];

console.log("Array at the Begining ==>", arrForEpty)




// A] By assigning an empty array
arrForEpty = []

console.log("\n")
console.log("Emppty Array by assigning empty array literal [] ==>", arrForEpty)





// B] By assigning array.length = 0
let arrForEpty2 = [1, 2, 3, 4, 5, 6];
arrForEpty2.length = 0;


console.log("\n")
console.log("By arr.length = 0 ==>", arrForEpty2)


console.log("\n")




// C] Using Splice() Method

const arrForEpty3 = [1, 2, 3, 4, 5, 6];

arrForEpty3.splice(0, arrForEpty3.length);

console.log("Empty_up an array using splice() ==>", arrForEpty3)





console.log("\n")


// D] By iterating over an Array

const arrForEpty4 = [1, 2, 3, 4, 5, 6];

for(let i = arrForEpty4.length; i > 0; i--){
    arrForEpty4.pop();
}


console.log("Empty Up Array by iterating ==>", arrForEpty4)



console.log("\n")






/******************************************************************************************************************/

// COMBINING  or   CONCATING AN ARRAY.

/*
    We can combine or cancat array with the help of following ways
    - Concat ()
    - ...Spread Operator
    - Flat(Infinity)           I-M-P
*/



// A] Concat()

// With the help of conact method we can concat multiple arrays into an existing Array.

const conArr1 = [];
const conArr2 = [4, 'a', 'b', 6];
const conArr3 = [{id: 1, name: 'a'}, {id: 2, name: 'b'}];
const conArr4 = ['last1', 'last2'];

const concatedArr = conArr1.concat(conArr2, conArr3, conArr4)

console.log("Concated Array using concat() method ===>", concatedArr)





console.log("\n")

// B] Using ...spread operator

const spreadedArray = [...conArr2, ...conArr4, ...conArr3]
console.log("Concated using spread operator ==>", spreadedArray)






console.log("\n")





// V-I-M-P

// C] Flat(Infinity)

// It combines nested array into a single array.
// Based on the questions of interviewer on Nested Arrays you can merge nested arrays into a single array and perform operations.


const nestedArray = [1, 2, [4, 5, [7, 8, 9, [{id: 1, name: 'abc'}] ], 6 ], 3 ];
console.log("Actual Nested Array ==>", nestedArray)
console.log("After flat(Infinity) ==>", nestedArray.flat(Infinity))

const checkFlatArr = nestedArray.flat(Infinity)
console.log("Check ==>", checkFlatArr[7])

console.log("\n")









/******************************************************************************************************************/

// SLICING AN ARRAY.

/*
    - Slice ()
    - With the help of slice( ) method we can create copy of specific portion of an Array.
    - In result slice( ) method will return new array of that portion.
    - Syntax   slice(start_index, end_index)
*/



const slicedArray = checkFlatArr.slice(2, 6) // With start index and end index.
console.log("Sliced copy or an array using slice( ) method ==>", slicedArray)

// If in the slice passed only first paramenter that is start index then from that index till array's length it will copy all the element
// For Example,

const sliceWithStartIdx = checkFlatArr.slice(3)
console.log("Slice with only start_index ==>", sliceWithStartIdx)





console.log("\n")













/******************************************************************************************************************/

// ITERATING OVER AN ARRAY


/*
    Iterating over an array can be possible using for_of loop and forEach() method.
    - About for_of loop you know.
    - Lets see forEach loop.
*/



// forEach( ) Method :
// The function inside forEach called for every array element and return that current element.

const iteratedArray = checkFlatArr.forEach((item, index)=>{
    console.log(`Index Number: ${index}, value: ${item}`)
});


console.log("\n")
// For_of Loop
for(let key of checkFlatArr){
    console.log(key)
}







console.log("\n")













/******************************************************************************************************************/

// SORTING AN ARRAY


/*
    In order to sort an array in ascending or descending order we have
    - Sort()
    - Reverse()
*/


const sortArr = [4, 5, 1, 2, 8, 7, 6, 3, 9]

console.log("Actual Array ==>", sortArr)


// A] Sort() :  Sort is used to sort an array in ascending order or descending order.
console.log("Sorted in ascending order using sort( ) ==>", sortArr.sort())


// B] Reverse() : It will arrange array element in descending or revers order
console.log("Sorted in descending order using reverse( ) ==>", sortArr.reverse())

// Or sort in ascending order
const ascSort = sortArr.sort((a, b) => a - b);

// Or sort in descending order
const descSort = sortArr.sort((a, b) => b - a);










console.log("\n")

/******************************************************************************************************************/

// FILTER AN ARRAY


/*
    Filter method runs its callback function for every array element and based on specified condition within callback function return a new array with only elements who have passed the provided condition - basically it is usefull for filter the array.
*/


const filterSample = [
    { id: 1, name: 'JavaScript' },
    { id: 2, name: 'Node.js' },
    { id: 3, name: 'Angular.js' },
    { id: 4, name: 'React.js' },
    { id: 5, name: 'Ecma Script' }
];



const filteredArray = filterSample.filter((elem)=>{
    return elem.id >= 2 && elem.id < 5;
})

console.log("Filtered Array ==>", filteredArray)










/******************************************************************************************************************/

// Map() Method.
/*
    - Array.map method calls its function for every array element and return a new array.
    - Inside the function we can concat array element with anything like html, strings, etc or we can perform any operation like calculations etc.
    - And in result each array element will be visible with that html or string.
    - You better know.
    - Syntax :
    .map((elem, index)=> {});
*/




console.log("\n")
console.log("\n")





/******************************************************************************************************************/

// Reduce() Method.

/*
    - Reduce() method iterate or call its callback function for each array element. Basically it will take two argument firrst one is the callback function. The callback function will also take two parameters first one is the accumulator and the second one is current value or item of array. While each iteration the current value will be get compared with the accumulator. The second argument of reduce is the initial value for accumulator of its callback funciton. Finally it will return result in a single value.
    - At each function call the current value will be compared with accumulator based on the conditions specified in the functions code_block.
    - The reduce() method takes two parameters first one its callback function and second is the initial_value for accumulator.
    - If the second parameter initial_value not provided then by default it take Array's first element as initial_value for accumulator.
    - Syntax :
      .reduce((acc, cur, index) => {}, initial_value)
*/

const reduceArray = [2, 4, 6, 8, 10]

const sum = reduceArray.reduce((acc, cur, index) => {
    console.log("Reduce at this index number ==>", index)
    return acc + cur;
}, 0)

console.log("Sum using Reduce() ==>", sum)




console.log("\n")
console.log("Finding Max using Reduce")

// Finding Max number using Reduce()

const numbers = [5, 2, 9, 1, 5];

const max = numbers.reduce((acc, cur, index)=>{

    //using Math.max()
    // return Math.max(acc, cur)

    return acc > cur ? acc : cur;

}, 0)

console.log("Max using Reduce ==>", max)



















// Excersice

//W.A.P from an given array find even and odd numbers and prnt their sum.

console.log("\n");
console.log("\n");
console.log("\n");
console.log("\n");
console.log("\n");
console.log("=============================Excersice=============================");
console.log("\n");
console.log("\n");


const sample = [20, 10, 8, 7, 2, 3, 4, 6, 5, 7, 9, 12];

const findElems = (input) =>{
    const even = [];
    const odd = [];

    for(let elem of input){
        if(elem % 2 === 0){
            even.push(elem)
        }else{
            odd.push(elem)
        }
    }

    const evenSum = even.reduce((acc, cur)=> acc + cur);
    const oddSum = odd.reduce((acc, cur)=> acc + cur);

    console.log("Even Numbers ==>", even)
    console.log("Odd Numbers ==>", odd)

    console.log("Total Even Numbers ==>", even.length)
    console.log("Total Odd Numbers ==>", odd.length)

    console.log("Even Sum ==>", evenSum)
    console.log("Odd Sum ==>", oddSum)
}

findElems(sample);






console.log("\n")
console.log("\n")

console.log("Program to generate Array from min to max range")


const arrayFromRange = (min, max) =>{
    const output = [];

    for(let i = min; i <= max; i++){
        output.push(i)
    }

    // return output
    console.log("Array from Range ==>", output)
}

arrayFromRange(1, 4)





console.log("\n")
console.log("Program to search an element in Array")

const searchArr = [2, 4, 6, 8, 10];


const search = (arr, item) => {

    let elem = arr.find((e) => e === item);

    if(elem){
        return elem;
    }else{
        return `${item} is not include in array`;
    };
};


console.log(search(searchArr, 6));










console.log("\n")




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






console.log("\n")

// Program to count the passed number how much time present in the provided Array.

const inputArray2 = [1, 2, 3, 4, 5, 6, 2, 1, 2, 1, 3];

const countOccurance = (arr, number) =>{
    let count = 0;

    // const check = arr.map((elem, index) =>{
    //     if(number === elem) count += 1
    // })

    // OR By Iterating over
    for(let key of arr){
        if(number === key) count += 1;
    }

    return count;
}



console.log("Check Occurance :", countOccurance(inputArray2, 2))








console.log("\n")

// Program that will return greater number from an Array
const getMax = (input) =>{
    const max = input.reduce((acc, cur) => acc > cur ? acc : cur, undefined)

    return max
}

// console.log("Get max: ", getMax(inputArray2))
// console.log("Get max: ", getMax([6, 5, 8, 1, 3]))
console.log("Get max: ", getMax([6])) // if pass only one number









console.log("\n")
