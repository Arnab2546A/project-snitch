import jwt from 'jsonwebtoken'
import config from '../config/config.js'
export const generateAccessToken=(userId,role)=>{
    const token = jwt.sign(
    { userId,role },
    config.ACCESS_TOKEN,
    { expiresIn: "15m" }
);
return token;
}

export const generateRefreshToken=(userId,role)=>{
    const token = jwt.sign(
    { userId,role },
    config.REFRESH_TOKEN,
    { expiresIn: "7d" }
);
return token;
}