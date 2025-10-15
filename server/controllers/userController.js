// desc register user
// route post /api/users/register
// access public
const asyncHandler = require("express-async-handler")
const User =  require('../models/userModels')
const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken")

const registerUsers = asyncHandler(async (req, res) => {
    const {userName, email, password}= req.body;
    if (!userName||!email||!password){
        res.status(400);
        throw new Error ("all fields are mandatory  ")
    }
    const userAvailable = await User.findOne({email})
    if (userAvailable){
        res.status(400)
        throw new Error ("user already registered")
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({
        userName,
        email, 
        password : hashedPassword,
    })
    console.log(`user created ${user}`)
    if(user){
        res.status(201).json({_id:user.id,email:user.email})
    } else{
        res.status(400)
        throw new Error ("user data is not valid")
    }
})  

const loginUsers = asyncHandler(async (req, res) => {
    const {email, password}= req.body;
    if (!email||!password){
        res.status(400)
        throw new Error("all fields are mandatory")
    }
    const user = await User.findOne({email});
    if (user&&(await bcrypt.compare(password, user.password))){
        const accesssToken=jwt.sign({
            user:{
                username: user.username,
                email: user.email,
                id: user.id
            },
        }, process.env.ACCESS_TOKEN_SECRET,
        {expiresIn:"15m"}    
    )
        res.status(200).json({accesssToken});
    } else{
        res.status(401)
        throw new Error("email or password is not valid")
    }
})

const currentUsers = asyncHandler(async (req, res) => {
    res.json(req.user)
})

module.exports = {registerUsers, loginUsers, currentUsers}
