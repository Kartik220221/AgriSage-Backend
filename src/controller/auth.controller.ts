import { Request,Response,NextFunction } from "express"
import { prisma } from "../db/db";
import { decodeAuthToken, generateAcessToken, generateAuthToken, generateRefreshToken } from "../utils/jwt";
import { sendOtp, verifyOtp } from "../utils/otp";
import bcrypt from "bcrypt"
import { verifyPassword } from "../utils/auth";
import { NotFoundError, ValidationError } from "../error/MyError";

export const userSignUp = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const {name,email,password} = req.body;
        if(!name||!email||!password){
            throw new ValidationError("all fields are required")
        }
        const user = await prisma.user.findFirst({where:{email}})
        if(user){
            throw new ValidationError("user already exists")
        }
        const hashedPassword = await bcrypt.hash(password,10)
        const authToken = generateAuthToken({name,email,password:hashedPassword})
        res.cookie("authToken",authToken);
        
        await sendOtp(email,name,"user-signup-email")
        res.status(201).json({message:"otp sent successfully"})
    }
    catch(error){
        next(error)
    }
}

export const userSignUpResendOtp = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const authToken = req.cookies.authToken;
        const userData = decodeAuthToken(authToken)
        await sendOtp(userData.email,userData.name,"user-signup-email")
        res.status(201).json({message:"otp sent successfully"})
    }catch(error){
        next(error)
    }
}

export const userSignUpVerifyOtp = async(req:Request,res:Response,next:NextFunction)=>{
    try{

        const otp = req.body.otp;
        const authToken = req.cookies.authToken;
        const userData = decodeAuthToken(authToken);
        const exisitingUser = await prisma.user.findFirst({where:{email:userData.email}});
        if(exisitingUser){
            throw new ValidationError("user already registered");
        }
        await verifyOtp(otp,userData.email);
        
        const user = await prisma.user.create({data:userData});

        res.cookie("accessToken",generateAcessToken(user.id));
        res.cookie("refreshToken",generateRefreshToken(user.id));

        res.status(201).send({message:"otp verified successfully"});

    }catch(error){
        next(error)
    }
}

export const userLogIn = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const {email,password} = req.body;
        if(!email||!password)throw new ValidationError("all fields are required")
        const user = await prisma.user.findFirst({where:{email}});
        if(!user)throw new NotFoundError("email not registered");
        await verifyPassword(user.password,password,email);
        res.cookie("accessToken",generateAcessToken(user.id));
        res.cookie("refreshToken",generateRefreshToken(user.id));
        res.status(201).json({message:"login successful"})
    
    }catch(error){
        next(error)
    }
}

