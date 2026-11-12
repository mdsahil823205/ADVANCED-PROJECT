import express from "express";
// @desc import controllers
import { registerController, loginController, verifyOtpController, getMeController, logoutController } from "../controller/auth.controller.js";
// @desc import validators
import { registerValidator, loginValidator, verifyOtpValidator } from "../validator/authValidator.js";
// @desc import middleware
import isAuthMiddleware from "../middleware/isAuth.middleware.js";
const authRouter = express.Router();
// @desc register route
authRouter.post("/register", registerValidator, registerController)
// @desc verify otp route
authRouter.post("/verify-otp", verifyOtpValidator, verifyOtpController)

// @desc login route
authRouter.post("/login", loginValidator, loginController)

//@desc logout route
authRouter.post("/logout", isAuthMiddleware, logoutController)

// @desc get user route
authRouter.get("/get-me", isAuthMiddleware, getMeController)
export default authRouter;