import userModel from '../model/user.model.js'
import bcrypt from 'bcryptjs'
import {generateAccessToken,generateRefreshToken} from '../utils/auth.util.js'
const registerUserController=async (req,res)=>{
    try{
        const {name,email,password,role}=req.body;
    const isUserExists=await userModel.findOne({
        email
    })

if(isUserExists){
    return res.status(400).json({
        message:"user already exists",
        error:[
            {
                field:"email",
                message:"user already exists for this email"
            }
        ]
    })
}

const user=await userModel.create({
    email,
    name,
    passwordHash:await bcrypt.hash(password,12),
    role
})

const accessToken=generateAccessToken(user._id,user.role);
const refreshToken=generateRefreshToken(user._id,user.role);
return res.status(201).json({
    message:"user created successfully",
    user,
    accessToken,
    refreshToken
})
    }
    catch(err){
        return res.status(500).send("Internal server error")
    }
}

export {registerUserController};