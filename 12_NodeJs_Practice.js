
// Main index.js file
import express from 'express';
import cors from 'cors';

// Import routes
import authRoute from "./path.js"


const app = express();
app.use(express.json()); // in order to application receive from req.body

// app.use(cors()) - in order to resolve cross origin hit issue from different port or allow specific port.



// Health check route or api.
app.get("/", (req, res) => {
    return res.status(200).send({
        success: true,
        message: "Server is up and running."
    })
});


//Use routes 
app.use("/server/auth", authRoute);


app.listen(5000, ()=>{
    console.log('Server is running on port: 5000');
});









//Routes
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

import express from 'express';
import {getAllUsers, registerNewUser, login} from './authController.js';
const router = express.Router();


router.post("/registerUser", registerNewUser);
router.post("/login", login);
router.get("/allUsers", authMiddleware, getAllUsers); // add here later auth-middleware.



export default router;




//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Auth middle ware for above allUsers route
import jwt from "jsonwebtoken";

export const authMiddleware = async(req, res, next) => {
    try {
        let token;

        const authToken = req.headers; // or from req.body;

        if(!authToken){
            return res.status(400).send({
                success: false,
                message: "Token not provided",
            });
        };

        const compareToken = jwt.verify(token, process.env.JWT_SECRET_KEY);

        //if token not valid
        if(!compareToken){
            return res.status(400).send({
                message: 'Invalid token',
            });
        };

        const checkUser = await User.findOne({username: compareToken?.username});

        if(!user){
            return // error message and status
        }

        // assign token and user info to req
        req.token = authToken;
        req.user = checkUser,

        // finally call next()
        next();
    } catch (error) {
        //Error status and message
    };
};







//Schemas for mongoDB
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
}, {timeStamps: true});


const User = mongoose.Model("User", userSchema);
export default User;







//Controllers
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Import User scema from above schemas.
import User from "./models/user.model.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


export const registerUser = async(req, res) => {
    try {
        const {username, password} = req.body;

        // check user alredy exist or not
        const checkUser = await User.findOne({username});

        if(checkUser){
            res.status(401).json({
                success: false,
                message: 'User already exist',
            });
        };

        // Hash password using bcryptjs
        const hashedPassword = bcrypt.hashSynch(password, 10);

        const newUser = await User.create({
            username,
            password,
        });

        return res.statu(200).send({
            success: true,
            message: 'User created successfully.'
        });

    } catch (error) {
        console.log('Error while register user ==>', error.message);
        return res.statu(400).send({
            success: false,
            message: 'Internal Server Error',
        });
    };
};


export const login = async(req, res) => {
    try {
        const { username, password} = req.body;

        //Check if user exist or not
        const checkUser = await User.findOne((username));

        if(!checkUser){
            return res.status(401).json({
                success: false,
                message: 'User not found!'
            });
        };

        //Compare password using bcrypt
        const comparePassword = bcrypt.compareSync(password, checkUser?.password);
        if(!comparePassword){
            return res.status(400).send({
                success: false,
                message: "Incorrect username or password.",
            });
        };


        // generate token
        const token = await jwt.sign({username}, process.env.JWT_SECRET_KEY);

        return res.status(200).send({
            success: true,
            user: checkUser,
            token,
        });

    } catch (error) {
        console.log('Error while login', error.message);
        return res.status(400).send({
            success: false,
            message: 'Internal server error.',
        });
    };
};


export const allUsers = async(req, res) => {
    try {
        const users = await User.find();
        return res.status(200).send({
            success: false,
            message: 'something',
            usersusers,
        })
    } catch (error) {
        // error log and response.
    }
};










//JOIN or Populate():
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// Consider comments schema

import mongooose from "mongooose";


const commentSchema = new mongooose.Schema({
    comment: {
        type: String,
        required: true,
    },
    comment_by: {
        type: mongooose.Schema.Types.ObjectId,
        ref: 'User', // <-- This telss mongoose which model to consider or search for this fields stored _id.
    },
}, {timeStamp: true})

const Comment = mongooose.model("Comment", commentSchema);
export default Comment;



// At the time of storing the comment into DB
import Comment from './comment.moodel.js';

export const createComment = async(req, res) => {
    //...all the steps;
    const currentUser = req.user;

    const comment = await Comment.create({
        comment: req.body.comment, // or something,
        comment_by: currentUser?._id, // Storing current logged in user's id to populate his details.
    })
};




// Now while getting all comments.
export const getAllComments = async(req, res) => {
    //... all the steps and validaitons

    const comments = await Comment.find().populate("comment_by", "-password"); // here -password is saying just nod include users password field

    /* Output:
{
  _id: ObjectId("65c52..."),
  comment: "Hello World",
  comment_by: {
    _id: ObjectId("65c510..."),
    name: "John Doe",
    email: "john@example.com"
    // Not inculding password of each users.
  }
}
*/
};


















//Pagination, Search, Filter:
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
import Product from './product.model.js';


export const getProducts = async(req, res) => {
    //...steps of try_catch and validations.

    const page = req.query.page || 1;
    const limit = req.query.limit || 10;
    const search = req.query.search || "";

    // build query;
    let query = {};

    //Add search for productName field
    if(search){
        // put within query for productName search.
        // the $options for case sensative like search or check for both small and capital letters.
        query.productName = {$regex: search, $options: 'i'};
    };

    const skip = (page - 1) * limit;

    // Finally query with promise.all method

    const [products, totalItems] = await Promise.all([
        Product.find(query)
        .skip(skip)
        .limit(limit),
        Product.countDocuments(query), // This will return total docuemnt count within de-structured second totalItems.
    ]);


    // round up total pages;
    const totalPages = Math.ceil(totalItems / limit); // this will return total pages.

    return res.status(200).send({
        success: true,
        
        products: products,
        pagination: {
            currentPage: page,
            totalPages: totalPages,
        },
    })
};

