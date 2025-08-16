import { Request,Response,NextFunction } from "express"
import { AppError } from "../error/MyError"
export const errorMiddleware = async(err:any,req:Request,res:Response,next:NextFunction)=>{
    if(err instanceof AppError){
        return res.status(err.statusCode).json({error:err.message})
    }
    else if(err instanceof Error){
        return res.status(500).json({error:err.message})
    }
    res.status(500).json({error:"internal server error unexpected"})
}