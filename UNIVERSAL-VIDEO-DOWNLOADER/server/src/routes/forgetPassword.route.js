import express from "express";
import { forgetPasswordController, verifyOtpController, resetPasswordController } from "../controller/forgetPassword.controller.js";
const forgetPasswordRouter = express.Router();
forgetPasswordRouter.post("/", forgetPasswordController);
forgetPasswordRouter.post("/verify-otp", verifyOtpController);
forgetPasswordRouter.post("/reset-password", resetPasswordController);
export default forgetPasswordRouter;