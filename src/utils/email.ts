import ejs from "ejs"
import nodemailer from "nodemailer"
import path from "path"

export const sendEmail = async(email:string,template:string,username:string,otp:string)=>{
    try {
        console.log("sending transporter email")
        const transporter = nodemailer.createTransport({
        host:process.env.SMTP_HOST,
        port:Number(process.env.SMTP_PORT),
        secure:false,
        auth:{
            user:process.env.SMTP_USER,
            pass:process.env.SMTP_PASSWORD  
        }
    })
    console.log("creating the tranporter")
    const html = await ejs.renderFile(
        path.join(__dirname,"../email-templates",`${template}.ejs`),{username,otp}
    )

    await transporter.sendMail(
        {
            from:process.env.SMTP_USER,
            to:email,
            subject:"Your Otp Code",
            html
        }
    )
    } catch (error) {
        throw error   
    }
}