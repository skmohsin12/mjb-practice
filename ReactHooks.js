

// What is React ?


/* Ans:
    - A Javascript library for building high performance, production ready, web applications.
*/






// Why we can use Ract over other frameworks or libraries ? or benefits of React ?


/* Ans: 
    - We can design and reuse components (write it once and use at multiple places).
    - Its Virtual DOM Feature: That makes react super fast updating dom elements and instead of updating whole application DOM it will change only that specific portion.
    - JXS :  It use JSX that allows us to write both HTML and Javascript code together.
    - It have huge community support: It designed by META and there are thousands open source packages there that wwe can easily use in react.
*/








// React Fiber :

/* Ans:
    - It is responsible for the reconciliation process of comparing Vritual DOM with Actual DOM.
    - FYU: Basically it act like a reconciliator (doing reconciliation process),
*/










// Difference between library and frameword ?

/*Ans:
    Library : Like freely we can write our code, we decide the flow, structure, etc like React (we decide the routes, pages, flow, etc).

    Frameword: In a framework it will decide all the rules. Rules are already predefined, the folder-structure, files, etc. Means we have to work according to the rules of framework. It is a set of already defined rules.
*/











// Why from a React compoent's return() statement we can retrun only one element <div></div> and all the jsx code within it ?

/* Ans:
    - As under the hood React uses Javascript and from a javascript function we can return only one statement or object.
    - That's why React component will also allow to return only one element. But we can include our rest JSX code inside it.
  
*/





// What is Vite ?

/* Ans:
    - A modern altra fast build tool and local development server.
    - We can also use to create many applications like React, Vue, Angular, etc
*/







// ES6 Features:

/*
    - Let and Const Keywords.
    - Template Literals.
    - Default Parameters.
    - Arrow Function.
    - Spread Operator.
    - Rest Operator.
    - Async/await keywords., etc.
*/







// What are states in React ?

/* Ans:
    - Basicaly states are used to store or keep values, data, or response of something  of React components.
    - That we can access, use, and update any time.
*/









// useState() hook.

/*
    - useState() is hook in react. That we can use to put data, values, or response of something within it.
    - Later on we can easily access them using its getter, update them using its setter.

*/








/**********************************************************************************************************/

// useReducer() hook.

/*
- useReducer() hook is a alternative of useState() hook for managing complex state.
- It basically accept two parameters a reducer function and a initial State.
- The reducer function is also accept two parameters as current state and action.
- And based on actions or action types it is updating the state
- Finally using its getter we can get the updated state and using its setter we can pass the actions to the reducer function.
*/

const initialState = 0;
const reducer = (state, action) => {
    switch(action){
        case "increment":
            return state + 1;
        case "decrement":
            return state === 0 ? 0 : state - 1;
        case "reset":
            return initialState;
        default:
            return state;
    };
};

const [count, setCount] = useReducer(reducer, initialState);


// Within jsx

<h1>Count {count}</h1>

<button onClick={()=> setCount("increment")}>Increment</button>
<button onClick={()=> setCount("decrement")}>Decrement</button>
<button onClick={()=> setCount("reset")}>Reset</button>













/***********************************************************************************************/

// useEffect() hook.

/*
    - In React useEffect() is used to handle the side effects, run something wehenever the component is get mounted or updated.
    - If asked what does mean of side-effects ==> Means to execute something which is outsite the scope of component like calling a API end-point.
    - useeffec() is used to update the DOM, Fetching data from an API end-point.
    - How can we run useEffect() conditionally ==> in dependancy array of useEffect() by passing dependancies - whenever the dependanciew will changed or updated such useEffects will get run or executed automatically.
    - How can we run useEffect() only once when component will get mounted ? ==> By passing a empty dependancy array - use useEffect will get run only once when the component will get mounted.
*/






/***********************************************************************************************/

// Props Drilling..

/*
    - In order to send props till Nth component dwon the tree - it is required to pass the props throughout each components till targated component - such situation called props drilling.
*/










/***********************************************************************************************/

// Context API.

/*
    - It solves the problem of props drilling - to pass the data till tagated component within down the tree.
    - We have to create context.
    - Then need Provider and inject (means pass the props) the props that we have to pass within the components tree.
    - Then within the targated component - Need Create a consumer that will detect or consume the passed props. 
    - And within the consumer using the call back function we can get and show/use the props.
*/

// Example of context api
// Component 1


import { createContext } from "react";
import Comp2 from "./Comp2"


export const Greetings = createContext("");

const Comp1 = () => {

    return (
        <div>
            <h1>Context API</h1>
            <h1>Comp_1</h1>

            <Greetings.Provider value={"Good Morning :)"}>
                <Comp2 />
            </Greetings.Provider>
        </div>
    );
};

export default Comp1;


/*******************************/
// Component 2

import Comp3 from "./Comp3";

const Comp2 = () => {
    return (
        <div>
            <h1>Comp_2</h1>
            <Comp3 />
        </div>
    );
};

export default Comp2;


/*******************************/
// Component 3

import { Greetings } from "./Comp1";



const Comp3 = () => {
    return (
        <div>
            <h1>Comp_3</h1>
            {/* Using below consumer we can detect and use the passed props without effort of props drilling */}
            <Greetings.Consumer>
                {(prop) => {
                    return <h1>Props from parent using contextAPI : {prop}</h1>

                }}
            </Greetings.Consumer>
        </div>
    );
};

export default Comp3;









/***********************************************************************************************/

// useContext()

/*
    - At the targeted component it simplify the extra complex consumer part.
    - In situation where multiple props were provided then with context API we also required in targated component multiple consumers and its logic.
    - Using useContext() hook we can overcome with the consumer logic.
    - Within targated component in useContext if we provided the passed props created context.
    - Then we will with less code and complex logic we can use the passed props
*/

// Example

//ComponentA

import { createContext } from "react";
import ComponentB from "./CompB";


export const SayHi = createContext("");
export const SayWorking = createContext("");

const ComponentA = () => {
    return (
        <div>
            <h1>Props using - useContext()</h1>
            <h1>Comp_A</h1>

            <SayHi.Provider value={"Hi - Props using useContext() :)"}>
                <SayWorking.Provider value="Hi - Working :)">
                    <ComponentB />
                </SayWorking.Provider>
            </SayHi.Provider>
        </div>
    );
};

export default ComponentA;




/*******************************/
// ComponentB

import ComponentC from "./CompC";


const ComponentB = () => {
    return (
        <div>
            <h1>Comp_B</h1>
            <ComponentC />
        </div>
    );
};

export default ComponentB;



/*******************************/
// ComponentC

import { useContext } from "react";
// imported created and passed context
import { SayHi, SayWorking } from "./CompA";


const ComponentC = () => {

    // using useContext we can easily use the passed props.
    const hi = useContext(SayHi);
    const working = useContext(SayWorking);

    return (
        <div>
            <h1>Comp_C</h1>
            <h1 style={{color: "maroon", fontWeight: "bolder"}}>{hi}</h1>
            <h1 style={{color: "maroon", fontWeight: "bolder"}}>Yes {working}</h1>
        </div>
    );
};

export default ComponentC;








/***********************************************************************************************/

// useRef()

/*
    - The useRef() hook is used for directly accessing and manipulating DOM elements.
    - You can explain the inputRef.current.focus() example - like on click of a button the input got focused.
    
*/

// Example

import { useRef } from "react";


const InputFocus = () => {
    const inputRef = useRef(null);

    const focusInput = () => {
        inputRef.current.focus();
    };


    return (
        <div>
            <h1>useRef Demo</h1>
            <input type="text" ref={inputRef}/>
            <Button onClick={focusInput}>Click to Focus</Button>
        </div>
    );
};

export default InputFocus;


/***********************************************************************************************/





// Performance Optimization.

// Using the following way's we can optimize performance of a React application.
/*
- Preventing un-necessary re-renders.
- Code splitting.
- Lazy Loading.
- By De-bounce search inputs api calls - you know about.
- For large data we can implement paggination (lazy load them when required).
- By optimizing images (by using a WebP format, compressed, responsive, etc images).
*/






// Performance optimization hooks - useCallback() and useMemo().
/***********************************************************************************************/


// A] useCallback()

/*
    - The useCallback() hook memoized or chached or remember a function definition between component re-renders.
    - Basically it accepts two parameters first one is the funciton to memorize and second one is the dependancy array.
    - If the state provided within its dependancy array then only react ignores previous function reference in memory for the same function and create new reference in memory.


    - It will memoized or chached the passed callback funciton - only recreate or re-execute it only when the value within its dependancy has changed.

    - It remember that funciton and do not re-execute it over re-renders if value within its dependancy array did not changed.
*/



// Example

import React, { useState, useCallback } from 'react';

export default function ProductPage() {
    const [productId, setProductId] = useState(101);

     // useCallback with [productId] as a dependency - it will momoized this on re-renders and re-execute it only if the productId has changed.
    const handlePurchase = useCallback(() => {
        
        // API call logic goes here...
        
        // Simply one counter logic
    }, [productId]); 

    return (
        <div>
            <h1>Product Dashboard</h1>
            <p>Current Product ID: {productId}</p>

            {/* Changing the productId here - React will notice it will re-create and re-exuce the handlePurchase callback function. */}
            <button onClick={() => setProductId(prev => prev + 1)}>
                Switch Product
            </button>
        </div>
    );
}





// B] useMemo()

/*
    - The useMemo() hook memoized or chached or remember the result or value of a function.
    - When the value of its dependancy array has changed then it obser that and replace the old chached result value with new one.
    - Its usefull as when state is changed React completely re-renders that component. So when used the useMemo() even if the component re-rendered React remember the previous cashed resutl value and do not start it from zero or begining value.
*/

// Example

function expensiveCalculation(num) {
  console.log("Running slow calculation...");

  for (let i = 0; i < 1000000000; i++) {} // Artificial delay

  return num * 2;
};


import React, { useState, useMemo } from 'react';

function App() {
  const [number, setNumber] = useState(1);


  const doubledNumber = useMemo(() => {
    return expensiveCalculation(number);
  }, [number]); // Only re-run if 'number' changes!


  // any other state changes operations like
  const changeTheme = () => {} // when this function update state and this component will re-render React will remember memoize the vale of number (like 10 if we incremented it) 

  return (
    <div>
        <button onClick={() => doubledNumber()}>
            Increment Numbers
        </button>

        <button onClick={() => changeTheme()}>
            Other Operation
        </button>
    </div>
  );

}


/***********************************************************************************************/




// React.memo or simpley memo()
/*
    - The React.memo() prevent a functional component from unnecessary re-renders if there is not any change within its props or states.
    - Its not an hook its a feature of React I think after React.js version 16 introduced.
*/

// Example

import { useRef } from "react";


const InputFocusMemo = () => {
    const inputRef = useRef(null);

    const focusInput = () => {
        inputRef.current.focus();
    };


    return (
        <div>
            <h1>useRef Demo</h1>
            <input type="text" ref={inputRef}/>
            <Button onClick={focusInput}>Click to Focus</Button>
        </div>
    );
};

export default React.memo(InputFocusMemo); // like this while exporting a function just wrap it within React.memo() similar to this now the React.memo() prevent the InputFocusMemo component if its props or states are not changed.




/***********************************************************************************************/

// What is HOC - Higher Order Component.

/*
    - A Higer Order Component is a pure function that takes another component as an argument and returns a new enhanced component.
*/



// Example - same counter component but with different background colors.

const Counter = () => {
    return(
        <div>
            ... Counter logic like count, increment button etc.
        </div>
    );
};

const App = () => {
    return (
        <div>
            {/* Same counter with different background colors */}
            <HOCRed prop={Counter} />
            <HOCGreen prop={Counter} />
        </div>
    )
};

// Hoc taking counter as prop and returning with red background
const HOCRed = (prop) => {
    return (
        <div style={{backgroundColor: "red"}}>
            <prop.prop />
        </div>
    );
};

// Hoc taking counter as prop and returning with green background
const HOCGreen = (prop) => {
    return (
        <div style={{backgroundColor: "green"}}>
            <prop.prop />
        </div>
    );
};








//Uplift Props from Child to Parent Component
/***********************************************************************************************/

/*
    - Yes it is possible using two ways:
    1. We can pass a callback funciton as prop to child component from parent. Then within child component if we invoke that funciton and pass arguments then in this way we can get the props from parent to child.
      - Simply say possible by passing a callback function as props to child and in the child we can invoke that function and pass arguments.
    
    2. By passing the setter of a state as props to child component. And if we invoke that setter function and set the value then in such way also we can get the props in Parent componet from child.

    Note: Practically how possible you know about.
*/




/***********************************************************************************************/

// Custom Hooks


/*
    - Custom hooks are basically JavaSript funcitons that allows us to extract and re-use the same logic accross multiple places of our application.

    - In situation we have to use same logic accross multiple or many components or places within our application.
    - Then in such situation writing the same code again and again does not make sense.
    - So we can write the logic within a function handler or within a custom hook. Import it within our required places and call or invoke it.
    - Everytime it will return the same output as per our need.
    - We must define the custom hooks at the root or top level in order to every nested places it must be accessible.
    - We must follow the naming convension using the (use) prefix before a custom hook - For example useAuth(), usePermission(), useTitle(), etc.
*/


// Example


// Simple custom hook for toggle something like open close models, dropdowns, etc.

import { useState } from 'react';

// useToggle custom hook
function useToggle(initialValue = false) {

  const [value, setValue] = useState(initialValue);

  const toggle = () => {
    setValue((prev) => !prev);
  };

  // Return the state and the toggle function in an array
  return [value, toggle];
}

export default useToggle;




// And suppose within the DiagnosticComponent component we need that logic inside our applicaiton.
import useToggle from './useToggle';  // import the custom hook.

function DiagnosticComponent() {

// de-structure the value as isOpen and toggle funciton as toggleMenu
const [isOpen, toggleMenu] = useToggle(false);

return (
    <div>
        {/* Calling and using the same toggle logic */}
        <button onClick={toggleMenu}>
            {isOpen ? 'Close Menu' : 'Open Menu'}
        </button>
    </div>
    );
}










/***********************************************************************************************/
// What are Controlled and Uncontrolled componenets in React ?


/* Controlled Component:
    - For the components whose input fields changes we have managed by States or useState such components are called controlled component.
    - Like onChange using the e.target.value we are setting into a useState() and maintaining.
*/


/* Uncontrolled Components:
    - A component whose input elements value maintained by DOM it self not state. Such components are called uncontrolled component.
    - For example:
        - Using ref() or useRef()  like ref.current.value for that element. Means we are maintaining by DOM.
*/








/***********************************************************************************************/

// New features or hooks of React 19.


//A]  <Activity />


/*
    - In situation of conditionally rendering and hiding elements from UI - in case conditionally rendering like { isVisible && <Component /> it will completly hide the element and remove from the DOM as well.
    - The <Activity /> is usefull in situation where we want to conditionally hide and render the elements also we want it will not removed from the DOM also their states/props should also be there or preserved.
    - In such situation <Acitivity /> will be helpful.
    - It will be usefull for Tabs, Sidebars, etc - while switching from one to other. The previous one tabs state/props will be preserved behind the scene.
*/

// Note:- do not explain display: none in this.



// Example

// Before - if the isVisible will be false it will completely remove the component and its states from the DOM. When isVisible will be true then the component will be visible on UI but from its reseted or initial states.
{isVisible && <Component/>}


// After - using Activity - you can understand the following
<Activity mode={isVisible ? 'visible' : 'hidden'}>
    <Component />
</Activity>






// B] useEffectEvent()

