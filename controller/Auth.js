const bcrypt = require("bcrypt");
const User = require("../models/user.js");
const jwt = require("jsonwebtoken");
require("dotenv").config();

//signup 

exports.signup = async(req , res)=>{
   try{
       //get data 
       const{name,email,password,role} = req.body;
       //check if user already presemnt
       const userDetails = await User.findOne({email});
       if(userDetails){
        return res.status(400).json({
            success:false,
            message:"User already exits",
        });
       }
  //secure password 
  let hashPassword;
  try{
     hashPassword = await bcrypt.hash(password,10);
  }
  catch(err){
    return res.status(400).json({
        success:false,
        message:"Something went wrong"
    });
  }
  

//create entry for user 
const user = await User.create({
    name,email,hashPassword,role
});

return res.status(200).json({
    success:true,
    message:"User Created successfully"
})



   } catch(err){
    return res.status(500).json({
        sucess:false,
        message:"something went wrong"
    });
   }
}

//login controller 
exports.login = async(req,res)=>{
    try{
        //fetch data 
        const {email,password} = req.body;
        //validation 
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"please fill all details"
            })
        }
        const reqUser = await User.findOne({email});
        if(!reqUser){
            return res.status(401).json({
                success:false,
                message:"Invalid user , please signup first"
            });

        }
        const payload = {
            email:reqUser.email,
            id:reqUser._id,
            role:reqUser.role,
        }
        //verify user and generate a jwt token 
        if(await bcrypt.compare(password,reqUser.password)){
            let token = jwt.sign(payload,process.env.JWT_SECRET,{
                                            expiresIn:"2h"
            });

            
            const userData = reqUser.toObject();
            userData.token= token ;
            userData.password=undefined;

        
         const options = {
            expires:new Date(Date.now()+ 3*24*60*1000),
            httpOnly:true,
         }

         res.cookie("token",token,options).status(200).json({
            success:true,
            token,
            reqUser,
            message:"user logged in successfully"
         });

         
        }
        else{
            return res.status(401).json({
                success:false,
                message:"invalid user "
            })
        }

    }
    catch(err){
        return res.status(400).json({
           success:false,
           message:err.message 
        });
    }
}