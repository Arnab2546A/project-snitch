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

export const verifyRefreshToken=(refreshToken)=>{
    return jwt.verify(
    refreshToken,
    config.REFRESH_TOKEN
);
}
export const verifyAccessToken=(accessToken)=>{
    return jwt.verify(
    accessToken,
    config.ACCESS_TOKEN
);
}