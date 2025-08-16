import express from "express";
import { userLogIn, userSignUp, userSignUpResendOtp, userSignUpVerifyOtp } from "../controller/auth.controller";
import { checkAuthToken } from "../middlewares/authtoken.middleware";

export const authRouter = express.Router();

authRouter.post("/sign-up",userSignUp);
authRouter.post("/sign-up-verify-otp",checkAuthToken,userSignUpVerifyOtp);
authRouter.post("/sign-up-resend-otp",checkAuthToken,userSignUpResendOtp);
authRouter.post("/log-in",userLogIn);



