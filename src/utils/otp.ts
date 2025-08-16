import { ValidationError } from "../error/MyError";
import { redis } from "../redis/db"
import { sendEmail } from "./email";

export const checkOtpRestriction =async(email:string)=>{
    try{
        if(Number(await redis.get(`${email}-user-auth-resend-otp`))>3){
            throw new ValidationError("max otp resend reached try again later")
        }

        if(Number(await redis.get(`${email}-user-auth-verify-otp`))>3){
            throw new ValidationError("max otp verification attempts reached please try again later");
        }
    }
    catch(error){
        throw error
    }
}

export const sendOtp = async(email:string,name:string,template:string)=>{
    try{
        console.log("checked the otp")
        await checkOtpRestriction(email)
        console.log("generating otp now")
        const otp = generateOtp()
        console.log("setting to redis")
        await redis.set(`${email}-otp`,otp,{ex:600});
        console.log("sending email")
        await sendEmail(email,template,name,otp)

    }catch(error){

        throw error

    }
}

export const verifyOtp = async(otp:string,email:string)=>{
    try{
        await checkOtpRestriction(email)
        const storedOtp = await redis.get(`${email}-otp`);
        if(storedOtp!==otp){
            const attempts = Number(await redis.get(`${email}-user-auth-verify-otp`))+1  || 1

            await redis.set(`${email}-user-verify-otp`,attempts)

            throw new ValidationError(`incorrect otp. ${3 - attempts} left`)
        }
    }catch(error){
        throw error;
    }
}

const generateOtp = ()=>{
    return Math.floor(1000+Math.random()*9000).toString()
}