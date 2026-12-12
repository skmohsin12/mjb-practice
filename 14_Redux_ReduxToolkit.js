// Within React Application install the following packages.

// npm i react-redux @reduxjs/toolkit




// A] Redux Slice:


/*
    - Within src create one new folder as Features.
    - Inside this we can create slices for our example we will create todoSlice.js
*/


import { createSlice } from "@reduxjs/toolkit";


const todoSlice = createSlice({
    name: 'todo', // slice name
    initialState: [], // initial state of this slice

    reducers: {
        //addTodo action
        addTodo: (state, action) => {
            state.push({
                id: Date.now(),
                text: action.payload,
            });
        },

        // another one editTodo action
        editTodo: (state, action) => {
            const {id, text} = action.payload;
            const todo = state.find((t) => t.id === id);

            //if found then update
            if(todo){
                todo.text = text;
            };
        },
    },
});


export const {addTodo, editTodo} = todoSlice.actions; //export actions to be used inside components

export default todoSlice.reducer; // export reducers object of this slice to be put inside redux store










//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// B] Create Store within src at root level of all pages or components store.js file

import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./Features/todoSlice.js";


export const store = configureStore({
    reducer: {
        todos: todoReducer,
    },
});













//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// C] Inject store within main.js or index.js file of application

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './store.js'

// See injecting store within our application at this point ==> <Provider store={store}>
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
  </StrictMode>,
)












//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// D] Now to insert data within redux store from a component dispatch action and pass the data or payload within it

//Here for creating or inserting data into todo

import { useDispatch } from 'react-redux'; // for dispatching action 
import { addTodo } from '../../Features/Todos/todoSlice'; // imported action from slice.
import {useState} from 'react';


const ToDoComponent = () => {
    const [text, setText] = useState("");

    const dispatch = useDispatch();

    //get the text and set within above state
    const handleChange = (e) => {}

    const handleDispatch =() =>{
        // dispatch addTodo action and pass the text to add within it
        dispatch(addTodo(text));
    };

    return (
        <div>
            <input type="text" value={text} onChange={handleChange}/>
            <button onClick={handleDispatch}>Add Todo</button>
        </div>
    );
};







//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// E] Get data from Redux store.

/*
    - No consider in a component we want to get the data from the redux store
*/

import { useSelector } from 'react-redux';


const ToDoListComponent = () => {
    // within useSelectors callback funciton parameter we will get states of store. From them at the following position we are getting todo.
    const todos = useSelector((state) => state.todo);

    return(
        <div>
            {/* Render todos using map */}
            {todos?.map((elem) => (
                <li>{elem.text}</li>
            ))}
        </div>
    );
};























// Now for fetching data from an api.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// A] create slice
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// in order to handle sideeffects or to fetch data from an api redux thunk or createAsynchThunk will be used.



export const fetchPosts = createAsyncThunk(
    "posts/fetchPosts", // first parameter will be for redux-devtools with this pathname it will show details
    // second will be a callback function
    async() => {
        const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
        const data = res?.data;
        return data;
    },
);





// Now actual slice with state to hold the above fetched posts.
const postSlice = createSlice({
    name: 'posts',
    initialState: {
        posts: [],
        status: 'loading', //  to put status for 'loading' || 'succeded' || 'failed'
        error: null, // to get and hold while fetching data 
    },

    reducers: {},

    // for async operations extra reducers are required
    extraReducers: (builder) => {

        // for pending state
        builder.addCase(fetchPosts.pending, (state) => {
            // In pending situation setting state.status = 'pending',
            state.status = 'pending';
            state.error = null;
        });

        // when data is loaded successfully
        builder.addCase(fetchPosts.fulfilled, (state, action) => {
            state.status = "succeded";
            state.posts = action.payload;
        });

        // in case of failed
        builder.addCase(fetchPosts.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message;
        });
    },
});



// export default postsSlice.reducer









//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// B] Now within the store put the reducer of postSlice as well 

import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./Features/todoSlice.js";
import postReducer from "./Features/postSlice.js";


export const storee = configureStore({
    reducer: {
        todos: todoReducer,
        posts: postReducer,
    },
});









//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// C] Now within a component to get the fetched data from store and render
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from '../../Features/Posts/postsSlice'; // that exported createAsyncThunk handler


const Posts = () => {
    const {posts, status, error} = useSelector((state) => state.posts);

    const dispatch = useDispatch();

    const handleFetchPosts = () => {
        //On click of a button dispatching or activiating createAsyncThunk's handler
        dispatch(fetchPosts());
    };

    return(
        <div>
            {/* render posts, status, and their error */}

            <button onClick={handleFetchPosts}>Fetch Posts</button>
        </div>
    );
};













// In order to prevent redux states from vanishing while refresh of application:
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Solution 1 :- Manually

/*
    - We can use Browsers local and session storage.
    - We can set redux toolkit stores state usine localStorage.setItem("Ken_name", JSON.stringify(data)) or similarly within session storage.
    - After reload or something se can re-initialize or update the state by taking from there by dispatching action or something using JSON.parse(localStorage.getItem("Key_name"));
*/


// OR

/*
    - We can use a external library called ===>  redux-persis;
    - The implementaton of this is a different part just let the interviewer know that you know about this. 
*/ 