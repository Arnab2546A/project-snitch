import userModel from '../model/user.model.js'
import bcrypt from 'bcryptjs'
import {generateAccessToken,generateRefreshToken,verifyRefreshToken} from '../utils/auth.util.js'
const registerUserController=async (req,res)=>{
    try{
        const {name,email,password}=req.body;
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
})

const accessToken=generateAccessToken(user._id,user.role);
const refreshToken=generateRefreshToken(user._id,user.role);
await userModel.findByIdAndUpdate(user._id,
    {
        refreshToken
    }
)
res.cookie('refreshToken',refreshToken,
    {
        httpOnly:true
    }
)

return res.status(201).json({
    message:"User created successfully",
    data:{
        email:user.email,
        name:user.name,
        id:user.id
    },
    accessToken
})
    }
    catch(err){
        return res.status(500).send("Internal server error")
    }
}

const loginController=async (req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await userModel.findOne({email});
        if(!user){
            return res.status(400).json({
                message:"Invalid email or password"
            })
        }
        const isValidPassword=await bcrypt.compare(password,user.passwordHash)

        if(!isValidPassword){
            return res.status(400).json({
                message:"Invalid email or password"
            })
        }
        const accessToken=generateAccessToken(user._id,user.role);
        const refreshToken=generateRefreshToken(user._id,user.role);
        res.cookie("refreshToken",refreshToken,{
            httpOnly:true
        })
        await userModel.findByIdAndUpdate(user._id,
            {
                refreshToken
            }
        )
        return res.status(200).json({
            message:"user logged in successfully",
            data:{
                email:user.email,
                name:user.name,
                role:user.role
            },
            accessToken
        })
    }
    catch(err){
        return res.status(500).json({
            message:"Internal Server error"
        })
    }
}
const refreshController=async (req,res)=>{
    const refreshToken=req.cookies.refreshToken;
    if(!refreshToken){
        return res.status(400).json({
            message:'refresh token is required'
        })
    }
    try{
        const data=verifyRefreshToken(refreshToken)
        const user=await userModel.findById(data.userId)
        if(refreshToken!=user.refreshToken){
            await userModel.findByIdAndUpdate(user._id,
                {
                    refreshToken:null
                }
            )
            return res.status(401).json({
                message:"Refresh token mismatch"
            })
        }
        const accessToken=generateAccessToken(user._id,user.role)
        const newRefreshToken=generateRefreshToken(user._id,user.role)
        res.cookie("refreshToken",newRefreshToken,{
            httpOnly:true
        })
        await userModel.findByIdAndUpdate(user._id,
            {
                refreshToken:newRefreshToken
            }
        )
        return res.status(200).json({
            message:"access token updated successfully",
            data:{
                email:user.email,
                name:user.name,
                role:user.role
            },
            accessToken
        })
    }
    catch(err){
        return res.status(400).json({
            message:"Invalid refresh token"
        })
    }
}
const authMeController=async (req,res)=>{
    const data=req.data
    const user=await userModel.findById(data.userId)
    return res.status(200).json({
        message:"User found successfully",
        data:{
            email:user.email,
            name:user.name,
            id:user._id
        },
    })
}
export {registerUserController,loginController,refreshController,authMeController};