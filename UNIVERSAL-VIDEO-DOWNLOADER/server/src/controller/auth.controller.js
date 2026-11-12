import otpModel from "../model/otpSchema.js";
import userModel from "../model/user.model.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../services/sendEmail.js";
import { generateToken } from "../utils/generateToken.js";
// <-------------------------------- register user ------------------------------------------------->
// @desc register user
// @route POST /api/auth/register
// @access public
const registerController = async (req, res) => {
    try {
        // destructure username, email and password from request body
        const { username, email, password } = req.body;
        // validation
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        // check is user is already registered
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already registered",
            });
        }
        /// this section is for otp generation and sending it to the user's email
        // create otp
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        // expire otp after 5 minutes
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
        // delete previous otp
        const deleteOtp = await otpModel.deleteMany({ email });
        // create new otp
        const createotp = await otpModel.create({
            email,
            otp,
            expiresAt,
        });
        // send otp to user's email
        await sendEmail({ email, otp, type: "register" });

        // delete otp after 5 minutes
        setTimeout(
            async () => {
                await otpModel.deleteOne({ email });
            },
            5 * 60 * 1000,
        );
        // return response
        return res.status(200).json({
            success: true,
            message: `Otp sent successfully to your Email: ${email}`,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

// <-------------------------------- verify otp ------------------------------------------------->
// @desc verify otp
// @route POST /api/auth/verify-otp
// @access public
const verifyOtpController = async (req, res) => {
    // destructure otp from request body
    const { username, email, password, otp } = req.body;
    // check otp is valid or not
    const otpRecored = await otpModel.findOne({ email });
    // check otp is expire or not
    if (!otpRecored) {
        return res.status(400).json({
            success: false,
            message: "Otp expire or not found",
        });
    }
    // check otp is correct or not
    if (otpRecored.otp !== otp) {
        return res.status(400).json({
            success: false,
            message: "Invalid Otp",
        });
    }

    let user = await userModel.findOne({ email });
    if (user) {
        return res
            .status(400)
            .json({ success: false, message: "User already verified" });
    }
    // create user
    user = await userModel.create({
        username,
        email,
        password,
        isValidated: true,
    });
    await otpModel.deleteOne({ email });
    // create jwt token
    const token = generateToken(user);
    // set cookie
    res.cookie("token", token, {
        httpOnly: process.env.NODE_ENV === "production" ? true : false,
        secure: process.env.NODE_ENV === "production" ? true : false,
        sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
        maxAge: 24 * 60 * 60 * 1000,
    });
    // return response
    return res.status(201).json({
        success: true,
        message: "User verified successfully",
        // return user data
        user: {
            username: user.username,
            email: user.email,
            isValidated: user.isValidated,
            id: user._id,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        },
    });
};

// <-------------------------------- login user ------------------------------------------------->
// @desc login user
// @route POST /api/auth/login
// @access public
const loginController = async (req, res) => {
    // destructure username, email and password from request body
    // emailOrUsername = email OR username
    const { emailOrUsername, password } = req.body;
    // check email and password are required
    if (!emailOrUsername || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required",
        });
    }
    // check user is exist or not
    const user = await userModel
        .findOne({
            $or: [{ email: emailOrUsername }, { username: emailOrUsername }],
        })
        .select("+password");
    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }
    // check user is validated or not
    if (!user.isValidated) {
        return res.status(400).json({
            success: false,
            message: "Please verify your email first",
        });
    }
    // check password is correct or not
    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
        return res.status(400).json({
            success: false,
            message: "Invalid password",
        });
    }
    // create jwt token
    const token = generateToken(user);
    // set cookie
    res.cookie("token", token, {
        httpOnly: process.env.NODE_ENV === "production" ? true : false,
        secure: process.env.NODE_ENV === "production" ? true : false,
        sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
        maxAge: 24 * 60 * 60 * 1000,
    });
    // return response
    return res.status(200).json({
        success: true,
        message: "User logged in successfully",
        // return user data
        user: {
            username: user.username,
            email: user.email,
            isValidated: user.isValidated,
            id: user._id,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        },
    });
};

// <-------------------------------- get me ----------------------------------------------------->
// @desc logout user
// @route POST /api/auth/logout
// @access private
const logoutController = async (req, res) => {
    try {
        // clear cookie
        res.clearCookie("token");
        // return response
        return res.status(200).json({
            success: true,
            message: "User logged out successfully",
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


// <-------------------------------- get me ----------------------------------------------------->
// @desc get me
// @route GET /api/auth/get-me
// @access private
const getMeController = async (req, res) => {
    try {
        // get user from request
        const user = req.user;
        // return response
        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            user,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export {
    registerController,
    verifyOtpController,
    loginController,
    logoutController,
    getMeController,

};
