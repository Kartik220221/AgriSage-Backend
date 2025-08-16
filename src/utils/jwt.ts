import jwt from "jsonwebtoken"
import { redis } from "../redis/db";
import { ValidationError } from "../error/MyError";

interface AuthTokenInterface{
    name:string,
    email:string,
    password:string
}

export const generateAcessToken = (id:string)=>{
    return jwt.sign({id},process.env.ACCESS_SECRET,{expiresIn:'15m'});
}


export const generateRefreshToken = async(id:string)=>{
    await redis.del(`${id}-access-token`);
    const accessToken = jwt.sign({id},process.env.REFRESH_SECRET,{expiresIn:"7d"});
    await redis.set(`${id}-access-token`,accessToken);
    return accessToken;
}


export const refreshTokens = async(refreshToken:string)=>{
    try{

        const userId = jwt.verify(refreshToken,process.env.REFRESH_SECRET);
        const storedAccessToken = await redis.get(`${userId}-access-token`);
        if(storedAccessToken!==refreshToken){
            throw new ValidationError("invalid credentials please log in again")
        }
        const accessToken = jwt.sign({id:userId},process.env.ACCESS_SECRET,{expiresIn:"15m"});
        return accessToken;

    }
    catch(error){
        throw error;
    }

}

export const generateAuthToken = async(payload:AuthTokenInterface)=>{
    try{
        const authToken = jwt.sign(payload,process.env.AUTH_SECRET,{expiresIn:"20m"});
        return authToken;
    }catch(error){
        throw error
    }
}

export const decodeAuthToken = (authToken:string)=>{
    try{
        const userData = jwt.verify(authToken,process.env.AUTH_SECRET);
        return userData as AuthTokenInterface
    }catch(error){
        throw error;
    }
}
