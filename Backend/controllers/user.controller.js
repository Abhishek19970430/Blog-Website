import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
// import { JsonWebTokenError } from "jsonwebtoken";
// this controller used for how user register  
export const register = async(req,res)=>{
    try{
        const {firstName,lastName,email,password}= req.body;
        if(!firstName|| !lastName || !email || !password){
            return   res.status(400).json({
                success:false,
                message:"All Feild are required"
                })
        }
        // if all the field present then check email

   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if(!emailRegex.test(email)){
        return res.staus(400).json({
            success:false,
            message:"Invalid email"
        })
    }

    // if email is valid than we check password if not valid return error message.
    if(password.length < 6 ){
        return res.staus(400).json({
            success:false,
            message:"password must be at least 6 charecters"
        })
    }
    // if password length is greater  than 6 than we check email alraedy exist or not in database
     const existingUserByEmail = await User.findOne({email:email});
     if(existingUserByEmail){
         return res.status(400).json({
            success:false,
            message: "Email already Exist"
         })
     }



     const hashPassword = await bcrypt.hash(password,10);
     // if email is also unique then crete User

      await User.create({
        firstName,
        lastName,
        email,
        password:hashPassword
      })
     
     return res.status(201).json({
        success:true,
        message:"Account created successfully"
     })


    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to register"
        })  
      }
}

export const login  = async (req,res)=>{
    try {
        const { email,password}= req.body;
        if(!email || !password){
            return res.status (400).json({
                success:false,
                message:"All field care required"
            })
        }

        let user= await User.findOne({email})// here we checked that it is register user or not.
        if(!user){
            return res.status(400).json({
                success:false,
                message:"Incorrect email or password"
            })
        }
        //if password is invalid than this code handle this case
        //niche "password" jo user ne input kiya aur user.password jo database me save
        // hai use compare kiya agar dono match kar gaye to  

        const isPasswordValid= await bcrypt.compare(password , user.password);
           console.log(isPasswordValid);
        if(!isPasswordValid){
            return res.status(400).json({
                success:false,
                message:"Invalid Cridentia"
            })
        }



        const token = await jwt.sign({userId:user._id},process.env.SECRET_KEY, {expiresIn:"1d"})
        return res.status(200).cookie("token",token, {maxAge: 1*24*60*60*1000, httpsOnly:true,sameSite:"strict"}).json({
            //yaha maxAge = cookie ke andar token ki max Age hai aur httpsOnly true aur sameSite:strict security purpose
            // ke liye use kiya hai   
            success:true,
            message:`Welcome back ${user.firstName}`,
            user
        })
    } catch (error) {
         console.log(error);
        return res.status(500).json({
            success:false,
            message:"Failed to login"
        })  
    }
}

export const logout = async (_, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "Logged out successfully.",
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
