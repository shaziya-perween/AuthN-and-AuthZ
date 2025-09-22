const mongoose = require("mongoose");
const User = require("../models/user.js");
const jwt = require("jsonwebtoken");
require("dotenv").config();


exports.auth = async(req , res,next)=>{
    try{
        //extract token from user 
     const token =  req.body.token ;
     if(!token){
        return res.status(401).json({
            success:false,
            message:"token is invalid",
        });
     }
     //verify token 
     try{
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decode);

        req.user= decode;
        next();
     }catch(e){
        return res.status(400).json({
            success:false,
            message:"invalid user",
        })
     }
    
    }catch(err){
        return res.status(401).json({
            success:false,
            message:"Unauthorized user"
        });
    }
}

exports.isStudent = async(req,res,next)=>{
    try{
        if(req.user.role !=="Student" ){
            return res.status(401).json({
                success:false,
                message:"this is protected route for student"
            });
        }
        next();
    }catch(e){
        return res.status(400).json({
            success:false,
            message:"something went wrong"
        });
    }
}

exports.isAdmin = async(req,res)=>{
    try{
        if(req.user.role !== "Admin"){
            return res.status(401).json({
                success:false,
                message:"this is protected route for only admin"
            });
        }
        next();
    }catch(err){
        return res.status(401).json({
            success:false,
            message:err.message,
        });
    }
}