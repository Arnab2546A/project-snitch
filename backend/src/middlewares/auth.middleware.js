import {verifyAccessToken} from '../utils/auth.util.js'
export const authenticate=async (req,res,next)=>{
    console.log(req.headers.authorization);
    const accessToken=req.headers.authorization?.split(" ")[1]
    if(!accessToken){
        return res.status(400).send("access token required")
}
try{
    const data=verifyAccessToken(accessToken)
    req.data=data;
    next()
}
catch(err){
    return res.status(400).json({
        message:"Invalid access token"
    })
}
}