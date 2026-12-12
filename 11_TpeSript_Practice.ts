

/*
    1. What is TypeScript?
    2. Difference between implicit and explicit types.
    3. Difference between type and interface.
    4. What are enum and tupple ?
    6. Any  vs  unknown  vs  never vs void?
    7. Unio Types - basically multiple types with a or |. It can be done only type. But inside interface while assigning for a field we can use multiple or/union like interface User = {name: String | Bumber | Boolean}
    8. Practice with mentioned code in this file. 
*/









// Basics
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>





// What is TypeScript ?

/*
    - TypeScript is a superset of Javascript with type annotations.
    - Means we have to define types for variables, data-structures - like what type of data they can hold.
*/







// While development why we use Typescript over plane javascript?

/*Ans:
    - It catches or show errors at the smae type while writing the code.
    - It forcefully tell us define or pass data with exact type. If we are passing or assigning correct data then it allows and if passing or assigning any data rather than defined types it heighligh and show us error. 
*/










// Difference between any vs unknown vs void  vs  never ?



/* Ans: 
    Any:
    - Any completely skip type checking while writing the code.
    
    Unknown:
    - Unknown tell us to prperly check the type before performing operations. It shows error like whatever you are doing check first its correct or not.

    Void:
    - Means it allows a function can return anything or any kind of value.

    Never:
    - Never like a funciton will never execute normally or it always return or throw an error.
*/



// Example of unknows
const val: unknown = 'check';
val.toUpperCase()






// Example of void
const checkVoid = (a: number, b: number): void => {
    console.log('This funciton can log such');
};

checkVoid(4, 6);




// Example of never
const throwError = (a: number, b: number): never => {
    throw new Error("Something went wrong!");
};









//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>




// declaring variables with their types right after



// Explicit types - declaring types right there after.
const fname : string = "Mohsin";
const age: number = 32;
const isDeveloper: boolean = true;


// console.log("Name: ", fname);
// console.log("Age: ", age);
// console.log("Is Developer: ", isDeveloper);







// Implicit Types - Means typescript compiler will assume the type of a variable by considering type of its assigned value.

let adminAge = 30; // here we have not specified the variable type or what type of it is.

console.log(adminAge); // behind the scene typescript will assume that type of variable adminAge will be number.



// Explicit Types:

// Means we have declred or defined the type of variable

const userr_name: string = 'Test User';  // string type
const isAdming: boolean = false;
const id: number = 25;

















// Difference between   Type  vs  Interface:
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/*Ans:
    Type:
    - We cannot extend type.
    - It support definig union types like    type a = number | string | boolean;
    - Assigning tuples types is possible like     type arr = [number, string];


    Interface:
    - We can easily extend Interface.
    - It not support defining of union types. Not possible with interface. But for property inside a interface can have union types.
    - It cannot support tuples directly but for a property inside a interface will be possible.
*/





// We cannot extend fixed type like if we are using for a object.

// Examples of both:
type NewUser = {
    name: string,
    age: number
};

let userObj: NewUser = {
    name: 'Test User',
    age: 30,
}




// We can extend new properties of interface.
interface NewUser2{
    name: string,
    age: number | string | boolean,  // inside for a property it can support union types
    arr?: [number, string, boolean],  // inside for a property it can support tuples. 
    isAdmin?: boolean
};


// here as NewUser3 we are extending for NewUser2 and adding new property.
interface NewUser3 extends NewUser2{
    city: string
}

const userObj2: NewUser3 = {
    name: 'New User',
    age: 30,
    city: "Somewhere",
    isAdmin: false,
};


















// Generics:
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/*Ans:
    - Generics act like a placeholder to pass types according to us.
    - What type we will pass it became its type. 
    - With the help of generics we can re-use the same logic and can also pass data of different types.
*/




// Example:

// Here for bellow funciton <T> is the generic we can pass according to us.
// We have also assigned its parameter (a) also will be the type of generic T.
// Also defined as our function will return kind of generic value T.

function checkGeneric <T> ( a : T): T {
    return a;
};



// here while calling we are passing different type of values to generic T and re-using same funciton.
checkGeneric<string>("Hello");
checkGeneric<number>(23);
checkGeneric<boolean>(true);












// Type Assertion : (its similar like aliases with AS keyword)
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


/* Ans:
    - With Type Assertion (aliases) we can tell typescript to treat a value as particular type.
    - For such values with AS keyword we can define a type for a value.
*/





// Example:


// Here we told tsc the input will be  AS HTMLInputElement.
const input = document.getElementById('input') as HTMLInputElement;



// Example2:
let str: unknown = "Hello Admin!";
let len = (str as string).length;  // here after type assertion as string the .length property works without any issue.







// ENUMS.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

/*
    - Enums are set of constants defined in form of an object - later to a variable we can assign value from a enum using dot notation.
*/



//Example

enum UserDetails{
    Username= 'John Doe',
    Age = 30,
    Address = "Somewhere"
};


const uName = UserDetails.Username; // we have assigned 
const uAge = UserDetails.Age; // we have assigned age
const uAddress = UserDetails.Address; // we have assigned address


console.log(uName); // it will print 'John Doe'
console.log(uAge); // it will print 30
console.log(uAddress); // it will print "Somewhere"
















// TUPLES.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

/*
    - Tuples means a array of fixed number of elements with their type of values - like you have used in apaylo .Net project.
*/


// Declare a Tuple
let employee: [string, number, boolean?];

employee = ['JD', 225, false];

employee = ['JK', 63];



// Example2
let employee2: [number, string];

// employee2 = ["", 25];  - this will not work - as asign string at 0th index and number on 1st index.
employee2 = [25, "PK"];




// We can also use Tuples directly as

const details: [number, string, boolean?] = [225, "DSDS"];
















//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// Typesricpt with Functions

function add(a: number, b: number): boolean {
    return a > b ? true : false;
}


// Example 2
const sub = (a: number, b: number): number => {
    return a - b;
}

console.log("First Function ==> ", add(3, 6));
console.log("Second Function ==> ", sub(6, 3));












//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// ARRAY's

// A] Array of Numbers declaration

const arr: number[] = [3, 5, 8, 9];




// B] Array of Strings declaration

const arr2: string[] = ['sd', 'gd'];



// Note we can declare the above array of numbers or strings using the following way

const rollNum: Array<number> = [46, 78, 80]; // In build Array keyword for array's follong their type within angle brackets

console.log("Num Arr ==> ", rollNum);

const stdNames: Array<string> = ['abc', 'pqr'];

console.log("Str Arr ==> ", stdNames);


// One array method

const mul = arr?.map((elem: number): number => {
    return elem * 2;
});









//OBJECTS.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// In plane javascript
const user  = {
    name: 'John Doe',
    age: 30,
    isAdmin: true,
};



// But in typescript
interface User2{
    name: string,
    age: number,
    isAdmin: boolean,
    city?: "Nanded", // optional - not required field using ? mark
};


const user2: User2 = {
    name: "Shaikh Mudassir",
    age: 4,
    isAdmin: true
};














// ARRAY OF OBJECTS.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

interface Employee{
    name: string,
    age: number,
    isAdmin: boolean,
    city?: string,
};


const employees: Employee[] = [
    {
        name: 'John Doe',
        age: 25,
        isAdmin: true,
    },
    {
        name: 'Jane Doe',
        age: 25,
        isAdmin: false,
    },
];










// UNION TYPES or basically similar to or(||) operator.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

let userId: number | string; // means userId can be number or string


// assing numeric or string values to userId
userId = 25;

userId = "Hundred";





// Same we can do using type similary to interface

type ID = string | number;

const personId: ID = 20; // assigned numeric value.
const empId: ID = 'Thirty'; // assigned string value.




// another example of using type with fixed values.

type status = 'pending' | 'completed' | 'cancelled';

let orderStatus: status = 'pending';
let apiStatus: status = "completed";
let checkStatus: status = 'cancelled';








//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

/*
    - Menas for variables with a OR operator/symbol we will specify multiple types for that variable. From those kind of multiple types any one from that variable can consume value.
*/



let role: number | string | boolean; // appart from these types we cannot assing to role.

role = 25;
role = "";
role = false;
















// V-I-M-P
// While API call inside a funciton when it is required to define what type of promise it will return.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

interface Details{
    _id: string,
    name: string,
    age: number,
};


const getDetails = async(): Promise<Details> => {
    const res = await fetch('http://localhost or jsonplaceholder.com');
    const deetails: Details = await res.json();

    return deetails;
};

















// One api example with typescript
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
import {Request, Response} from 'express';



interface User {
    id: number,
    name: string,
    email: string,
    createdAt: Date,
};



// Service handler for getting user by id
const getUserById = async(id: number) : Promise<User | null> => {
    try {
        const userId = req.params.id;

        // db query 
        const result: any = await db.query('SELECT id, name, email, createdAt FROM users WHERE id = $1', [userId] )

        return result.rows[0] || null

        
    } catch (error: any) {
        console.log("Error while get user by id: ", error.message)
        throw new Error('Database query failed.')
    };
};




// Actual api
export const getUser = async(req: Request, res: Response): Promise<void> => {
    try {
        const userId = parseInt(req.params.id);

        const user = await getUserById(userId);

        return res.status(200).send({
            success: true,
            user,
        })
    } catch (error) {
        // handle error
    }
}

























// React with Typescript  -   Optional just for understanding
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

import {useState, useRef, React} from 'react';




interface User {
    id: number;
    name: string;
}

// In this way can define type for a useState:
const [users, setUsers] = useState<User[]>([]);







// Within a change handler type for a event

// const handleChange = (e: any) => {}; // you generally do like this

const handleChange = (e: React.ChangeEven<HTMLInputElement>) => {};







// With useRef();

const inputRef = useRef<HTMLInputElement>(null);

const focusInput = () => {
  inputRef.current?.focus();
};








// Purpose of tsconfig.json file in React application or somewhere ?


/*
    - It will be the configuration file for typescript compiler.
    - Basically it tells how the typescript code to transform or convert into standard Javascript code that a browser can understand.
*/