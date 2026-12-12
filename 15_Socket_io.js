

//
// HTTP	                                       WebSocket
// Request-response communication	     Two-way communication
// Usually separate requests	         Persistent connection
// Client generally initiates requests	 Both sides can send messages
// Suitable for REST APIs	             Suitable for real-time features




// A] Define socket with back-end running port or url for connection

//Inside src/helper/socket.js
// Install socket.io-client - npm i socket.io-client

import { io } from 'socket.io-client';

const url = "http://localhost:5000";

export const socket = io(url, {
    autoConnection: false,
});







//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// Within Navbar or somewhere within app where you want to use the socket.io notifications system.
// Navbar.js


import {socket} from "./src/helper/socket.js"; // from the above file.
import {useEffect, useState} from 'react';


const Navbar = () => {
    const [notifications, setNotifications] = useState([]);


    useEffect(() => {
        // call socket.connect() for connecting.
        socket.connect();

        // for sending socket.emit() and for listening socket.on();
        // The following will be get called at the back-end server as soon as socket connected with back-end
        //here first is the emit name and second are the data we want to send in that emit.
        socket.emit("join", 123, "John Doe");

        const handleNewNotification = (notification) => {
            //Update state instantly
            setNotifications((prev) => [notification, ...prev]);
        };

        socket.on("notification", handleNewNotification);

        //useEffect cleanup funciton
        return () => {
            socket.of("notification", handleNewNotification);
            socket.disconnect();
        };

        // socket.connect() for connecting and socket.disconnect() for disconnecting.

    }, []);


    

    return(
        <>
            {/* Now within html we can render notifications using .map() or do whatever. */}
        </>
    );
};
 
 








// Back-end or server side.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io'; // install socket.io

const app = express();
app.use(express.json());


const httpServer = http.createServer(app);


//Initialize socket.io and export in order to use it within controller handlers.
export const io = new Server(httpServer, {
    cors: {
        origin: "*", // allowing for all
        methods: ['GET', 'POST'],
    }
});



// INVOKING CONNECTION
io.on('connection', (socket) => {
    console.log('Connected to socket.io'); // this will be logged in console as socket connected successfully.

    // this will listen front-end's socket.emit("join", ...details method);
    socket.on("join", (userId, userName) => {
        console.log(`User with userid: ${userId} and username: ${userName} has joined`);
        socket.join(userId);
    });
});


httpServer.listen(5000, ()=> {
    console.log('App is running on port: 5000');
});













// Now finally from controller handler we need to send notification to front-end immidately.
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// import io from main index.js file.
import {io} from "../index.js";

export const addTask = async(req, res) => {
    //all the steps try_catch, validations, etc.

    // perform all the steps, store in db, and send or emit to front-end side immediatly as new notification
    const newNotification = {
        text: 'New task created',
        status: 'unread',
        // ..etc
    };

    io.emit('notification', newNotification);
};



// for additional details read your personal notes.

// know about what is room, etc. I thinks its when socket has been connected to back-end and when someone joined or connected to socket.