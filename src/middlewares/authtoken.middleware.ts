import { Request,Response,NextFunction } from "express"
import { ValidationError } from "../error/MyError";
export const checkAuthToken = (req:Request,res:Response,next:NextFunction)=>{
    try {
        const authToken = req.cookies.authToken;
        if(!authToken)throw new ValidationError("invalid credentials")
        next();
    } catch (error) {
        next(error)
    }
}